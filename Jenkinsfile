pipeline {
    agent any

    stages {
        stage('Clone repo') {
            steps {
                checkout scm
            }
        }

        stage('Build docker images') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'docker compose build'
                    } else {
                        bat 'docker compose build'
                    }
                }
            }
        }

        stage('Run containers') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'docker compose down'
                        sh 'docker compose up -d --build'
                    } else {
                        bat 'docker compose down'
                        bat 'docker compose up -d --build'
                    }
                }
            }
        }
    }
}
