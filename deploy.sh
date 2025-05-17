#!/bin/bash

echo "Starting..."
#--------------------------------------------------
echo "Building Docker images..."
docker build -t cloudcomputingproject-db -f Dockerfile.mongo .
docker build -t cloudcomputingproject-web1 -f Dockerfile.node .
docker build -t cloudcomputingproject-lb -f Dockerfile.haproxy .

#------------------------------------------------------
echo "Applying Kubernetes manifests..."
kubectl apply -f k8s/

#------------------------------------------------------
echo "Waiting for pods to be ready..."
kubectl wait --for=condition=ready pod --all --timeout=120s

#-----------------------------------------------
echo "📊 Cluster Status:"
kubectl get pods
kubectl get svc

#--------------------------------------------------------
echo "Opening HAProxy service..."
minikube service haproxy

echo "✅ Deployment complete!"
