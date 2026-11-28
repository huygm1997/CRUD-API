IF DB_ID(N'quanlysinhvien') IS NULL
BEGIN
    CREATE DATABASE [quanlysinhvien];
END
GO

USE [quanlysinhvien];
GO

IF OBJECT_ID(N'dbo.students', N'U') IS NULL
BEGIN
    CREATE TABLE [dbo].[students] (
        [id] [uniqueidentifier] NOT NULL,
        [student_code] [nvarchar](50) NOT NULL,
        [full_name] [nvarchar](255) NOT NULL,
        [email] [nvarchar](255) NOT NULL,
        [phone] [varchar](255) NULL,
        [class_name] [varchar](255) NULL,
        CONSTRAINT [PK_students] PRIMARY KEY ([id])
    );
END
GO

IF NOT EXISTS (SELECT 1 FROM [dbo].[students])
BEGIN
    INSERT INTO [dbo].[students] ([id], [student_code], [full_name], [email], [phone], [class_name])
    VALUES
        ('e78a09ed-6a65-48ce-be7e-410f6de63c89', N'SV007', N'Đặng Nhật Anh', N'g@gmail.com', '0966789012', 'C2024A'),
        ('0c8ee03c-184b-4d12-a8b4-6234f1cb531f', N'SV004', N'Phạm Minh Dũng', N'd@gmail.com', '0933456789', 'C2024A'),
        ('99f77886-b335-4d11-94bf-6240d2383114', N'SV005', N'Hoàng Thị Em', N'e@gmail.com', '0944567890', 'C2024B'),
        ('75c9818a-fbda-421e-b397-654869d0e9ac', N'SV008', N'Bùi Thảo H', N'h@gmail.com', '0977890123', 'C2024B'),
        ('5b599794-18e8-4a45-a6c2-755dcaf3881a', N'SV001', N'Nguyễn Văn A', N'a@gmail.com', '0901234567', 'C2024A'),
        ('d4e253c6-948e-4500-b823-87d5d3fde96d', N'SV009', N'Ngô Quốc I', N'i@gmail.com', '0988901234', 'C2024C'),
        ('422ff893-970a-47b5-b0b3-950bd08cc96b', N'SV002', N'Trần Thị B', N'b@gmail.com', '0912345678', 'C2024B'),
        ('49c77b9e-e56b-49a3-b89d-a2fb6b578c02', N'SV003', N'Lê Hoàng C', N'c@gmail.com', '0923456789', 'C2024C'),
        ('67a64038-d7a0-47f7-b536-bcc0b1d50364', N'SV010', N'Mai Lan K', N'k@gmail.com', '0999012345', 'C2024A'),
        ('35685adf-d811-491e-96c9-d858e5474c9d', N'SV006', N'Vũ Đức F', N'f@gmail.com', '0955678901', 'C2024C');
END
GO
