import { Controller, Get, Delete, Param } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Controller('gallery')
export class GalleryController {
  constructor(private readonly databaseService: DatabaseService) {}

  @Get()
  async getAll() {
    return this.databaseService.getGalleryItems();
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.databaseService.deleteGalleryItem(id);
  }
}
