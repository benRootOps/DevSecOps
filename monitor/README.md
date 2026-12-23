
monitor.sh - Linux Process Monitor

Simple bash monitoring tool for Linux systems. Built during Week 1 of my SRE / DevOps training.

What it does
- Monitors CPU load, available RAM, and top 5 processes by memory every 5 seconds
- Logs everything to `monitor.log`
- Alerts when a process uses > 80% RAM

Usage
```bash
chmod +x monitor.sh
./monitor.sh
Stack
Bash | `ps` | `free` | `/proc/loadavg` | `nproc`

Author
Benjamin Mba (benRootOps)
