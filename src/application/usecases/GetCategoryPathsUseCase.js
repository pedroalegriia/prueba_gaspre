const CategoryService = require("../../domain/services/CategoryService");

class GetCategoryPathsUseCase {
  execute(categoryStructure) {
    return CategoryService.getCategoryPaths(categoryStructure);
  }
}

module.exports = GetCategoryPathsUseCase;
