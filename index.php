<?php
$legacyPages = [
    'telechargement' => 'pages/telechargement.html',
];

$page = $_GET['page'] ?? null;

if ($page !== null && isset($legacyPages[$page])) {
    header('Location: ' . $legacyPages[$page], true, 302);
    exit;
}

header('Location: index.html', true, 302);
exit;
