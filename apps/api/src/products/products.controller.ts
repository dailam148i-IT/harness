import { Controller, Get, Param, Query } from "@nestjs/common";
import { Public } from "../common/public.decorator";
import { ProductsService } from "./products.service";

@Public()
@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  list(@Query("search") search?: string, @Query("category") category?: string) {
    return this.productsService.listPublic(search, category);
  }

  @Get(":slug")
  detail(@Param("slug") slug: string) {
    return this.productsService.getPublicBySlug(slug);
  }
}
