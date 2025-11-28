<?php

class Aluno extends Pessoa{
private string $rm;


public function __construct(string $rm, string $nome = ""){
parent::__construct($nome);
$this->rm = $rm;
}


public function getRm(): string{
return $this->rm;
}


public function setRm(string $rm): void{
$this->rm = $rm;
}
}