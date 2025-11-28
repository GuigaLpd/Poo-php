<?php

class Usuario{
private string $nomedelogin;


public function __construct(string $nomedelogin = ""){
$this->nomedelogin = $nomedelogin;
}


public function getNomeDeLogin(): string {
return $this->nomedelogin;
}


public function setNomeDeLogin(string $nome): void{
$this->nomedelogin = $nome;
}
}