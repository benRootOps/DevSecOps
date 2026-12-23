#!/bin/bash

echo "import des images dans le cluster k3s"

sudo k3s ctr images import pause.tar
sudo k3s ctr images import busybox.tar

sleep 6

echo "vérification de l'import de pause et busybox"
sudo k3s crictl images | grep -E 'pause|busybox'

echo "import des images du projet"
sudo k3s ctr images import frontend.tar
sudo k3s ctr images import backend.tar
sudo k3s ctr images import siem-ssh.tar
sudo k3s ctr images import siem-web.tar
sudo k3s ctr images import openresty.tar

echo "Les images ont été importer"

sleep 5

kubectl get pods -w
