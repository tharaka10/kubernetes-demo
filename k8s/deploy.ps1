$ErrorActionPreference = "Stop"

$NAME = "kubernetes-demo-api"
$USERNAME = "tharaka2000"
$IMAGE = "$USERNAME/$NAME:latest"

Write-Host "Building Docker image..."
docker push $IMAGE

Write-Host "Applying kubernetes manifests..."
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

Write-Host "Getting pods..."
kubectl get pods

Write-Host "Getting services..."
kubectl get services

Write-Host "Fetching the main service"
kubectl get services $NAME-service
