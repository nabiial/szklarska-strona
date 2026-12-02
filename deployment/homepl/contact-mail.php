<?php
/**
 * Gorna 22A contact form mailer for home.pl Hosting Biznes.
 * Install as /public_html/contact-mail.php.
 * Keep contact-mail-config.php one level ABOVE public_html.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function clean_text($value, int $maxLength): string
{
    if (!is_string($value)) return '';
    $value = trim($value);
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
    return function_exists('mb_substr')
        ? mb_substr($value, 0, $maxLength, 'UTF-8')
        : substr($value, 0, $maxLength * 4);
}

function encoded_subject(string $value): string
{
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Method not allowed.']);
}

if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 12000) {
    respond(413, ['error' => 'Request is too large.']);
}

$accountRoot = dirname(__DIR__);
$documentRoot = isset($_SERVER['DOCUMENT_ROOT']) && is_string($_SERVER['DOCUMENT_ROOT'])
    ? rtrim($_SERVER['DOCUMENT_ROOT'], '/')
    : __DIR__;
$documentRootParent = dirname($documentRoot);

$configCandidates = [
    $accountRoot . '/hidden/contact-mail-config.php',
    $documentRootParent . '/hidden/contact-mail-config.php',
    $accountRoot . '/contact-mail-config.php'
];
$configPath = null;
foreach ($configCandidates as $candidate) {
    if (is_file($candidate)) {
        $configPath = $candidate;
        break;
    }
}
if ($configPath === null) {
    error_log('[Gorna 22A] Contact mail config not found in the private hidden directory or FTP parent directory.');
    respond(503, ['error' => 'The contact form configuration file was not found.', 'code' => 'CONFIG_NOT_FOUND']);
}
if (!is_file($configPath)) {
    error_log('[Gorna 22A] Contact mail config is missing at the expected parent-directory path.');
    respond(503, ['error' => 'The contact form configuration file was not found.', 'code' => 'CONFIG_NOT_FOUND']);
}
if (!is_readable($configPath)) {
    error_log('[Gorna 22A] Contact mail config exists but PHP cannot read it.');
    respond(503, ['error' => 'The contact form configuration file is not readable.', 'code' => 'CONFIG_NOT_READABLE']);
}

try {
    $config = require $configPath;
} catch (Throwable $error) {
    error_log('[Gorna 22A] Contact mail config failed to load: ' . get_class($error));
    respond(503, ['error' => 'The contact form configuration could not be loaded.', 'code' => 'CONFIG_LOAD_FAILED']);
}
if (!is_array($config)) {
    error_log('[Gorna 22A] Contact mail config did not return an array.');
    respond(503, ['error' => 'The contact form configuration is invalid.', 'code' => 'CONFIG_INVALID']);
}

$expectedToken = (string)($config['token'] ?? '');
$providedToken = (string)($_SERVER['HTTP_X_HOMEPL_CONTACT_TOKEN'] ?? '');
if ($expectedToken === '' || $providedToken === '' || !hash_equals($expectedToken, $providedToken)) {
    respond(403, ['error' => 'Forbidden.']);
}

$rawBody = file_get_contents('php://input');
if (!is_string($rawBody) || strlen($rawBody) > 12000) {
    respond(413, ['error' => 'Request is too large.']);
}

$body = json_decode($rawBody, true);
if (!is_array($body)) respond(400, ['error' => 'Invalid request body.']);

// Honeypot: return fake success to simple bots without sending an email.
if (clean_text($body['website'] ?? '', 200) !== '') respond(200, ['ok' => true]);

$fullName = clean_text($body['fullName'] ?? '', 120);
$email = strtolower(trim(is_string($body['email'] ?? null) ? $body['email'] : ''));
$phone = clean_text($body['phone'] ?? '', 40);
$message = clean_text($body['message'] ?? '', 5000);
$consent = ($body['consent'] ?? '') === 'yes';

if (strlen($fullName) < 2) respond(400, ['error' => 'Please enter your name.']);
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    respond(400, ['error' => 'Please enter a valid email address.']);
}
if (!$consent) respond(400, ['error' => 'Required consent is missing.']);

$to = (string)($config['to'] ?? '');
$from = (string)($config['from'] ?? '');
if (!filter_var($to, FILTER_VALIDATE_EMAIL) || !filter_var($from, FILTER_VALIDATE_EMAIL)) {
    error_log('[Gorna 22A] Contact mail recipient or sender is invalid.');
    respond(503, ['error' => 'The contact form mail addresses are invalid.', 'code' => 'CONFIG_ADDRESSES_INVALID']);
}

$lang = strtolower((string)($_SERVER['HTTP_X_SITE_LANGUAGE'] ?? 'pl'));
if (!in_array($lang, ['pl', 'en', 'de'], true)) $lang = 'pl';

$labels = [
    'pl' => [
        'title' => 'Nowe zapytanie ze strony Górna 22A',
        'name' => 'Imię i nazwisko', 'email' => 'Adres e-mail', 'phone' => 'Telefon',
        'message' => 'Dodatkowe uwagi', 'language' => 'Wersja językowa',
        'consent' => 'Zgoda', 'consent_details' => 'Treść zaakceptowanej zgody',
        'consent_text' => 'Wyrażam zgodę na przetwarzanie moich danych osobowych w celu przesłania oferty nieruchomości oraz zaproszenia na dni otwarte, a także kontaktu w tej sprawie drogą e-mailową lub telefoniczną.',
        'date' => 'Data otrzymania'
    ],
    'en' => [
        'title' => 'New enquiry from Górna 22A website',
        'name' => 'Full name', 'email' => 'Email address', 'phone' => 'Phone',
        'message' => 'Additional notes', 'language' => 'Language version',
        'consent' => 'Consent', 'consent_details' => 'Text of accepted consent',
        'consent_text' => 'I consent to the processing of my personal data for the purpose of sending me the property offer and an invitation to the open days, and contacting me about this by email or telephone.',
        'date' => 'Received at'
    ],
    'de' => [
        'title' => 'Neue Anfrage von der Website Górna 22A',
        'name' => 'Vor- und Nachname', 'email' => 'E-Mail-Adresse', 'phone' => 'Telefon',
        'message' => 'Zusätzliche Hinweise', 'language' => 'Sprachversion',
        'consent' => 'Einwilligung', 'consent_details' => 'Wortlaut der Einwilligung',
        'consent_text' => 'Ich willige in die Verarbeitung meiner personenbezogenen Daten ein, damit mir das Immobilienangebot und eine Einladung zu den Besichtigungstagen zugesandt werden können und wir Sie hierzu per E-Mail oder telefonisch kontaktieren dürfen.',
        'date' => 'Eingegangen am'
    ]
];
$label = $labels[$lang];
$receivedAt = (new DateTimeImmutable('now', new DateTimeZone('Europe/Warsaw')))->format('Y-m-d H:i:s T');

$rows = [
    [$label['name'], $fullName],
    [$label['email'], $email],
    [$label['phone'], $phone !== '' ? $phone : '—'],
    [$label['message'], $message !== '' ? $message : '—'],
    [$label['language'], strtoupper($lang)],
    [$label['consent'], 'Tak / Yes'],
    [$label['consent_details'], $label['consent_text']],
    [$label['date'], $receivedAt]
];

$lines = [$label['title'], str_repeat('=', 48), ''];
foreach ($rows as [$rowLabel, $value]) {
    $lines[] = $rowLabel . ':';
    $lines[] = $value;
    $lines[] = '';
}
$plainText = implode("\r\n", $lines);

$subject = encoded_subject('[Górna 22A] Nowe zapytanie z formularza');
$encodedFromName = encoded_subject('Górna 22A');
$headers = [
    'From: ' . $encodedFromName . ' <' . $from . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit'
];

// home.pl recommends using -f with an existing mailbox on this hosting.
$sent = @mail($to, $subject, $plainText, implode("\r\n", $headers), '-f ' . $from);
if (!$sent) {
    error_log('[Gorna 22A] PHP mail() returned false for a contact form submission.');
    respond(502, ['error' => 'The message could not be sent. Please try again later.']);
}

respond(200, ['ok' => true]);
