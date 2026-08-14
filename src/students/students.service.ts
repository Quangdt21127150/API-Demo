import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Student, StudentDocument } from "./schemas/student.schema";
import {
  CreateStudentDto,
  PatchStudentDto,
  QueryStudentDto,
  UpdateStudentDto,
} from "./dto/students.dto";

@Injectable()
export class StudentsService {
  constructor(
    @InjectModel(Student.name) private studentModel: Model<StudentDocument>,
  ) {}

  async create(createStudentDto: CreateStudentDto): Promise<Student> {
    const created = new this.studentModel(createStudentDto);
    return created.save();
  }

  async findAll(
    query: QueryStudentDto,
  ): Promise<{
    total: number;
    offset: number;
    limit: number;
    data: Student[];
  }> {
    const offset = query.offset ?? 0;
    const limit = query.limit ?? 50;

    const [data, total] = await Promise.all([
      this.studentModel.find().skip(offset).limit(limit).exec(),
      this.studentModel.countDocuments().exec(),
    ]);

    return { total, offset, limit, data };
  }

  async findOne(studentId: number): Promise<Omit<Student, "studentId">> {
    const student = await this.studentModel.findOne({ studentId }).lean().exec();
    if (!student) {
      throw new NotFoundException(`Không tìm thấy học sinh với mã số '${studentId}'`);
    }
    const { _id, __v, studentId: _studentId, ...rest } = student as any;
    return rest;
  }

  async update(
    studentId: number,
    updateStudentDto: UpdateStudentDto,
  ): Promise<Student> {
    const student = await this.studentModel
      .findOneAndUpdate(
        { studentId },
        { ...updateStudentDto, studentId },
        { new: true, runValidators: true, overwrite: true },
      )
      .exec();
    if (!student) {
      throw new NotFoundException(`Không tìm thấy học sinh với mã số '${studentId}'`);
    }
    return student;
  }

  async patch(
    studentId: number,
    patchStudentDto: PatchStudentDto,
  ): Promise<Student> {
    const student = await this.studentModel
      .findOneAndUpdate({ studentId }, patchStudentDto, {
        new: true,
        runValidators: true,
      })
      .exec();
    if (!student) {
      throw new NotFoundException(`Không tìm thấy học sinh với mã số '${studentId}'`);
    }
    return student;
  }

  async remove(studentId: number): Promise<void> {
    const result = await this.studentModel.findOneAndDelete({ studentId }).exec();
    if (!result) {
      throw new NotFoundException(`Không tìm thấy học sinh với mã số '${studentId}'`);
    }
  }
}
