<?php

class Matricula{
private Aluno $aluno;
private Curso $curso;
private string $data;


public function __construct(Aluno $aluno, Curso $curso, string $data = null){
$this->aluno = $aluno;
$this->curso = $curso;
$this->data = $data ?? date('Y-m-d');
}


public function getAluno(): Aluno{
return $this->aluno;
}


public function getCurso(): Curso{
return $this->curso;
}


public function getData(): string{
return $this->data;
}
}