Hello readme file reader i hope wou are doing well.
The project was developed on Linux Mint.

After a restart, if the haproxy pod is not wokring properly (showing running state) on the the command: kubectl get pods -w
then it might need to re-apply the corresponding yaml file and start the mini kube service   with the following  commands :
minikube start
kubectl delete deployment haproxy
kubectl apply -f k8s/haproxy-deployment.yaml

