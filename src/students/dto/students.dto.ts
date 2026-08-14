import {
  ApiProperty,
  ApiPropertyOptional,
  OmitType,
  PartialType,
} from "@nestjs/swagger";
import { Type } from "class-transformer";
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
  Min,
  ValidateIf,
} from "class-validator";

export class CreateStudentDto {
  @ApiProperty({ example: 1, description: "Mã số học sinh" })
  @IsInt({ message: "Mã số phải là số nguyên" })
  @Min(1, { message: "Mã số phải lớn hơn 0" })
  studentId: number;

  @ApiProperty({ example: "Nguyễn Văn A", description: "Họ tên học sinh" })
  @IsString()
  @IsNotEmpty({ message: "Họ tên không được để trống" })
  fullName: string;

  @ApiProperty({
    example: "nguyenvana@gmail.com",
    description: "Email học sinh",
  })
  @IsEmail({}, { message: "Email không hợp lệ" })
  email: string;

  @ApiProperty({ example: "10A1", description: "Lớp" })
  @IsString()
  @IsNotEmpty({ message: "Lớp không được để trống" })
  className: string;

  @ApiPropertyOptional({ example: "Nguyễn Văn B", description: "Họ tên cha" })
  @IsOptional()
  @IsString()
  fatherName?: string;

  @ApiPropertyOptional({ example: "Trần Thị C", description: "Họ tên mẹ" })
  @IsOptional()
  @IsString()
  motherName?: string;

  @ApiPropertyOptional({
    example: "123 Đường ABC, Quận 1, TP.HCM",
    description: "Địa chỉ",
  })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiPropertyOptional({ example: "0901234567", description: "Số điện thoại" })
  @IsOptional()
  @IsPhoneNumber("VN", { message: "Số điện thoại không hợp lệ" })
  phone?: string;
}

export class UpdateStudentDto {
  @ApiProperty({ example: "Nguyễn Văn A", description: "Họ tên học sinh" })
  @IsString()
  @IsNotEmpty({ message: "Họ tên không được để trống" })
  fullName: string;

  @ApiProperty({
    example: "nguyenvana@gmail.com",
    description: "Email học sinh",
  })
  @IsEmail({}, { message: "Email không hợp lệ" })
  email: string;

  @ApiProperty({ example: "10A1", description: "Lớp" })
  @IsString()
  @IsNotEmpty({ message: "Lớp không được để trống" })
  className: string;

  @ApiProperty({
    example: "Nguyễn Văn B",
    description: "Họ tên cha (có thể để trống)",
  })
  @IsString()
  fatherName: string;

  @ApiProperty({
    example: "Trần Thị C",
    description: "Họ tên mẹ (có thể để trống)",
  })
  @IsString()
  motherName: string;

  @ApiProperty({
    example: "123 Đường ABC, Quận 1, TP.HCM",
    description: "Địa chỉ (có thể để trống)",
  })
  @IsString()
  address: string;

  @ApiProperty({
    example: "0901234567",
    description: "Số điện thoại (có thể để trống)",
  })
  @IsString()
  @ValidateIf((o) => o.phone !== "")
  @IsPhoneNumber("VN", { message: "Số điện thoại không hợp lệ" })
  phone: string;
}

export class PatchStudentDto extends PartialType(
  OmitType(CreateStudentDto, ["studentId"] as const),
) {}

export class QueryStudentDto {
  @ApiPropertyOptional({
    example: 0,
    description: "Số bản ghi bỏ qua (mặc định 0)",
    default: 0,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: "offset phải là số nguyên" })
  @Min(0, { message: "offset phải >= 0" })
  offset?: number = 0;

  @ApiPropertyOptional({
    example: 50,
    description: "Số bản ghi tối đa trả về (mặc định 50)",
    default: 50,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: "limit phải là số nguyên" })
  @Min(1, { message: "limit phải >= 1" })
  limit?: number = 50;
}
