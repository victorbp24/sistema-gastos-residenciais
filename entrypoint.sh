#!/bin/sh
echo "Restaurando pacotes..."
dotnet restore

echo "Rodando migrations..."
dotnet ef database update

echo "Iniciando aplicação..."
exec dotnet /app/out/TesteTecnicoVictorBorges.dll