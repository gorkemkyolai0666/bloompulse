import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  HttpCode,
} from '@nestjs/common';
import { StemsService } from './stems.service';
import { CreateStemDto, UpdateStemDto } from './dto/stem.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('stems')
@UseGuards(JwtAuthGuard)
export class StemsController {
  constructor(private stemsService: StemsService) {}

  @Get()
  list(
    @Request() req: { user: { firmId: string } },
    @Query('page') page?: string,
    @Query('condition') condition?: string,
  ) {
    return this.stemsService.list(req.user.firmId, {
      page: page ? parseInt(page, 10) : undefined,
      condition,
    });
  }

  @Get(':id')
  get(@Request() req: { user: { firmId: string } }, @Param('id') id: string) {
    return this.stemsService.get(req.user.firmId, id);
  }

  @Post()
  @HttpCode(201)
  create(
    @Request() req: { user: { firmId: string } },
    @Body() dto: CreateStemDto,
  ) {
    return this.stemsService.create(req.user.firmId, dto);
  }

  @Patch(':id')
  update(
    @Request() req: { user: { firmId: string } },
    @Param('id') id: string,
    @Body() dto: UpdateStemDto,
  ) {
    return this.stemsService.update(req.user.firmId, id, dto);
  }

  @Delete(':id')
  remove(@Request() req: { user: { firmId: string } }, @Param('id') id: string) {
    return this.stemsService.remove(req.user.firmId, id);
  }
}
