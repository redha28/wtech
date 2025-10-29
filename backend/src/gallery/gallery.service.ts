import { Injectable, NotFoundException } from '@nestjs/common';
import { ImageEntity } from './entity/gallery.entity';
import * as fs from 'fs';
import * as path from 'path';
import { PaginationResponseDto } from './dto/PaginationQueryDto';
import { CreateImageDto } from './dto/create-gallery/create.gallery.dto';
import { UpdateImageDto } from './dto/update-gallery/update.gallery.dto';

@Injectable()
export class GalleryService {
  private images: ImageEntity[] = [];
  private readonly dataPath = path.join(
    process.cwd(),
    'src',
    'data',
    'gallery.json',
  );

  constructor() {
    this.loadImages();
  }

  private loadImages() {
    try {
      const data = fs.readFileSync(this.dataPath, 'utf-8');
      const jsonData = JSON.parse(data);
      this.images = jsonData.images || [];
    } catch (error) {
      this.images = [];
      console.error('Error loading images:', error);
    }
  }

  private saveImages() {
    try {
      fs.writeFileSync(
        this.dataPath,
        JSON.stringify({ images: this.images }, null, 2),
      );
    } catch (error) {
      console.error('Error saving images:', error);
    }
  }

  findAll(
    page: number = 1,
    limit: number = 10,
  ): PaginationResponseDto<ImageEntity> {
    const total = this.images.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedImages = this.images.slice(startIndex, endIndex);

    return new PaginationResponseDto(
      paginatedImages,
      total,
      page,
      limit,
      'images retrieved successfully',
    );
  }

  findOne(id: number): ImageEntity {
    const image = this.images.find((img) => img.id === id);
    if (!image) {
      throw new NotFoundException(`Image with id ${id} not found`);
    }
    return image;
  }

  create(createImageDto: CreateImageDto): ImageEntity {
    const newId =
      this.images.length > 0
        ? Math.max(...this.images.map((img) => img.id)) + 1
        : 1;
    const newImage: ImageEntity = {
      id: newId,
      name: createImageDto.name,
      url: createImageDto.url,
    };
    this.images.push(newImage);
    this.saveImages();
    return newImage;
  }

  update(id: number, updateImageDto: UpdateImageDto): ImageEntity {
    const imageIndex = this.images.findIndex((img) => img.id === id);
    if (imageIndex === -1) {
      throw new NotFoundException(`Image with id ${id} not found`);
    }
    const updatedImage: ImageEntity = {
      ...this.images[imageIndex],
      ...updateImageDto,
    };
    this.images[imageIndex] = updatedImage;
    this.saveImages();
    return updatedImage;
  }

  remove(id: number): void {
    const imageIndex = this.images.findIndex((img) => img.id === id);

    if (imageIndex === -1) {
      throw new NotFoundException(`Image with id ${id} not found`);
    }

    this.images.splice(imageIndex, 1);
    this.saveImages();
  }
}
