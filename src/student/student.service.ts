import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

type Student = {
  id: number;
  name: string;
  age: number;
}

@Injectable()
export class StudentService {

  private student: Student[] = [
    { id: 1, name: "Ritul", age: 20 },
    { id: 2, name: "Jenil", age: 21 },
    { id: 3, name: "Harsh", age: 22 },
  ];

  create(createStudentDto: CreateStudentDto) {
    const newStudent = {
      id: this.student.length + 1,
      ...createStudentDto
    };
    this.student.push(newStudent);
    return newStudent;
  }

  findAll() {
    return this.student;
  }

  findOne(id: number) {
    return this.student.find(student => student.id === id)
  }

  update(id: number, updateStudentDto: UpdateStudentDto) {
    const index = this.student.findIndex(student => student.id === id)
    if (index == -1) {
      return `Student with id ${id} not found`
    }
    this.student[index] = {
      ...this.student[index],
      ...updateStudentDto
    }
    return this.student[index];
  }

  remove(id: number) {
    const index = this.student.findIndex(student => student.id === id)
    if (index == -1) {
      return `Student with id ${id} not found`
    }
    return this.student.splice(index, 1)[0]
  }

}


