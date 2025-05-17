#!/bin/bash

echo "Tearing down Cloud Computing Project resources..."

#-----------------------------------------------------------
echo "Deleting Kubernetes deployments and services..."
kubectl delete -f k8s/

#--------------------------------------------------------
echo "Removing local Docker images..."
docker rmi -f cloudcomputingproject-db cloudcomputingproject-web1 cloudcomputingproject-lb

#-------------------------------------------------------------
echo "Remaining Kubernetes pods/services (should be empty):"
kubectl get pods
kubectl get svc

echo "Clean-up complete!"
