<?php

class Professor extends Pessoa {
    private string $idProfessor = null;

    public function __construct(string $nome = "", string $idProfessor = null){
        parent::__construct($nome);
        $this->idProfessor = $idProfessor;
    }

    public function getIdProfessor(): ?string{
        return $this->idProfessor;
    }

    public function setIdProfessor(string $idProfessor): void{
        $this->idProfessor = $idProfessor;
    }
}
