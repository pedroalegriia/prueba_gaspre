const CategoryService = require("../../domain/services/CategoryService");

class FindCategoryByIdUseCase {
  execute(categoryStructure, id) {
    return CategoryService.findCategoryById(categoryStructure, id);
  }
}

module.exports = FindCategoryByIdUseCase;
