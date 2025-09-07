import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { PayementsService } from './payements.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('payements')
export class PayementsController {
  constructor(private readonly payementsService: PayementsService) {}

  @Get()
  findAll(@Req() req) {
    return this.payementsService.findAll(req.user.id);
  }
}
