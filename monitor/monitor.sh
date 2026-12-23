#!/bin/bash

monitor.sh - Semaine 1 - Monitoring processus

Usage: ./monitor.sh



LOG_FILE="monitor.log"

SEUIL_RAM=80

SEUIL_CPU=90



echo "=== Monitoring démarré : $(date) ===" | tee -a $LOG_FILE

echo "Coeurs CPU : $(nproc) | RAM totale : $(free -h | awk '/Mem:/ {print $2}')" | tee -a $LOG_FILE



while true; do

    DATE=$(date '+%Y-%m-%d %H:%M:%S')

    LOAD=$(cat /proc/loadavg | cut -d' ' -f1)

    MEM_AVAILABLE=$(free | awk '/Mem:/ {printf "%.1f", $7/$2*100}')



    echo "[$DATE] Load: $LOAD | RAM dispo: ${MEM_AVAILABLE}%"



    # Top 5 RAM

    echo "--- TOP 5 RAM ---"

    ps aux --sort=-%mem | head -6 | awk '{print $2, $4"% MEM", $11, $12}'



    # Alerte si un processus > 80% MEM

    ps aux --sort=-%mem | awk -v seuil=$SEUIL_RAM '$4 > seuil {print "ALERTE RAM: PID "$2" "$4"% "$11}'



    sleep 5

done
