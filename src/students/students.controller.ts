import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from "@nestjs/common";
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";
import { StudentsService } from "./students.service";
import {
  CreateStudentDto,
  PatchStudentDto,
  QueryStudentDto,
  UpdateStudentDto,
} from "./dto/students.dto";

@ApiTags("students")
@Controller("students")
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  @ApiOperation({ summary: "Thêm mới một học sinh" })
  @ApiResponse({ status: 201, description: "Tạo học sinh thành công" })
  @ApiResponse({ status: 400, description: "Dữ liệu không hợp lệ" })
  @ApiResponse({ status: 409, description: "Mã số hoặc email đã tồn tại" })
  create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentsService.create(createStudentDto);
  }

  @Get()
  @ApiOperation({ summary: "Lấy danh sách học sinh (hỗ trợ offset, limit)" })
  @ApiResponse({ status: 200, description: "Danh sách học sinh" })
  findAll(@Query() query: QueryStudentDto) {
    return this.studentsService.findAll(query);
  }

  @Get(":id")
  @ApiOperation({ summary: "Lấy thông tin một học sinh theo mã số" })
  @ApiParam({ name: "id", description: "Mã số học sinh (studentId)" })
  @ApiResponse({ status: 200, description: "Thông tin học sinh" })
  @ApiResponse({ status: 400, description: "Mã số không hợp lệ" })
  @ApiResponse({ status: 404, description: "Không tìm thấy học sinh" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.studentsService.findOne(id);
  }

  @Put(":id")
  @ApiOperation({ summary: "Sửa toàn bộ thông tin của một học sinh" })
  @ApiParam({ name: "id", description: "Mã số học sinh (studentId)" })
  @ApiResponse({ status: 200, description: "Cập nhật thành công" })
  @ApiResponse({ status: 400, description: "Dữ liệu không hợp lệ" })
  @ApiResponse({ status: 404, description: "Không tìm thấy học sinh" })
  @ApiResponse({ status: 409, description: "Mã số hoặc email đã tồn tại" })
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateStudentDto: UpdateStudentDto,
  ) {
    return this.studentsService.update(id, updateStudentDto);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Sửa một vài trường thông tin của học sinh" })
  @ApiParam({ name: "id", description: "Mã số học sinh (studentId)" })
  @ApiResponse({ status: 200, description: "Cập nhật thành công" })
  @ApiResponse({ status: 400, description: "Dữ liệu không hợp lệ" })
  @ApiResponse({ status: 404, description: "Không tìm thấy học sinh" })
  @ApiResponse({ status: 409, description: "Mã số hoặc email đã tồn tại" })
  patch(
    @Param("id", ParseIntPipe) id: number,
    @Body() patchStudentDto: PatchStudentDto,
  ) {
    return this.studentsService.patch(id, patchStudentDto);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: "Xóa một học sinh" })
  @ApiParam({ name: "id", description: "Mã số học sinh (studentId)" })
  @ApiResponse({ status: 204, description: "Xóa thành công" })
  @ApiResponse({ status: 400, description: "Mã số không hợp lệ" })
  @ApiResponse({ status: 404, description: "Không tìm thấy học sinh" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.studentsService.remove(id);
  }
}
