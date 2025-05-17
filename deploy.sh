#!/bin/bash

echo "🚀 Starting Cloud Computing Project Deployment..."

# Step 1: Build Docker Images
echo "🔨 Building Docker images..."
docker build -t cloudcomputingproject-db -f Dockerfile.mongo .
docker build -t cloudcomputingproject-web1 -f Dockerfile.node .
docker build -t cloudcomputingproject-lb -f Dockerfile.haproxy .

# Step 2: Apply Kubernetes YAMLs
echo "📦 Applying Kubernetes manifests..."
kubectl apply -f k8s/

# Step 3: Wait for pods to become ready
echo "⏳ Waiting for pods to be ready..."
kubectl wait --for=condition=ready pod --all --timeout=120s

# Step 4: Show pod and service status
echo "📊 Cluster Status:"
kubectl get pods
kubectl get svc

# Step 5: Open HAProxy service in browser
echo "🌐 Opening HAProxy service..."
minikube service haproxy

echo "✅ Deployment complete!"
