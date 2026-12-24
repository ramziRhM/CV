@echo off
title CV Portfolio - CHIKHI Ramzi
echo Lancement du serveur local video (Byte-Range 206) sur http://127.0.0.1:5500 ...
start "" http://127.0.0.1:5500
python "%~dp0server.py" 5500
