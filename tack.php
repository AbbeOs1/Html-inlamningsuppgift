<?php
// Kontrollerar om sidan öppnades via ett skickat POST-formulär
$isPostRequest = ($_SERVER['REQUEST_METHOD'] === 'POST');

// Hämtar och sanerar formulärdata med htmlspecialchars för att förhindra XX-attacker
$senderName = isset($_POST['sender_name']) ? htmlspecialchars(trim($_POST['sender_name']), ENT_QUOTES, 'UTF-8') : '';
$senderEmail = isset($_POST['sender_email']) ? htmlspecialchars(trim($_POST['sender_email']), ENT_QUOTES, 'UTF-8') : '';
$subjectKey = isset($_POST['subject']) ? $_POST['subject'] : '';
$message = isset($_POST['message']) ? htmlspecialchars(trim($_POST['message']), ENT_QUOTES, 'UTF-8') : '';

// Översätter värdet från <select name="subject"> till en läsbar text
$subjectLabels = [
    'jobb' => 'Jobberbjudande eller rekrytering',
    'projekt' => 'Förfrågan om webbutvecklingsprojekt',
    'ovrigt' => 'Övrig fråga'
];

