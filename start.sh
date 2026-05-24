#!/bin/bash
cd "$(dirname "$0")"
npm run dev &
sleep 3
IP=$(ipconfig getifaddr en0)
open "http://$IP:5173"
wait
