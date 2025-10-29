import {
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { GalleryService } from './gallery.service';
import { ImageEntity } from './entity/gallery.entity';
import { CreateImageDto } from './dto/create-gallery/create.gallery.dto';
import { PaginationResponseDto } from './dto/PaginationQueryDto';

@ApiTags('gallery')
@Controller('gallery')
export class GalleryController {
  constructor(private readonly galleryService: GalleryService) {}

  @Post()
  @ApiTags('Create Image')
  @ApiResponse({
    status: 201,
    description: 'Image created successfully',
    type: ImageEntity,
  })
  @ApiResponse({
    status: 201,
    description: 'Image Created',
    type: ImageEntity,
  })
  createImage(createImageDto: CreateImageDto): ImageEntity {
    return this.galleryService.create(createImageDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all images with pagination' })
  @ApiResponse({
    status: 200,
    description: 'List of images with pagination',
    type: PaginationResponseDto,
  })
  findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ): PaginationResponseDto<ImageEntity> {
    return this.galleryService.findAll(page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get image by ID' })
  @ApiResponse({
    status: 200,
    description: 'Image retrieved successfully',
    type: ImageEntity,
  })
  @ApiResponse({
    status: 404,
    description: 'Image not found',
  })
  findOne(@Query('id') id: number): ImageEntity {
    return this.galleryService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update image by ID' })
  @ApiResponse({
    status: 200,
    description: 'Image updated successfully',
    type: ImageEntity,
  })
  @ApiResponse({
    status: 404,
    description: 'Image not found',
  })
  updateImage(
    @Query('id') id: number,
    updateImageDto: CreateImageDto,
  ): ImageEntity {
    return this.galleryService.update(id, updateImageDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete image by ID' })
  @ApiResponse({
    status: 204,
    description: 'Image deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Image not found',
  })
  removeImage(@Query('id') id: number): void {
    this.galleryService.remove(id);
  }
}
