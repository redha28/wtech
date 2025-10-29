import { ApiProperty } from '@nestjs/swagger';

export class ImageEntity {
  @ApiProperty({ example: '1' })
  id: number;

  @ApiProperty({ example: 'Sample Image' })
  name: string;

  @ApiProperty({ example: 'https://example.com/image.jpg' })
  url: string;
}
