const GetCategoryPathsUseCase = require("../../application/usecases/GetCategoryPathsUseCase");
const FindCategoryByIdUseCase = require("../../application/usecases/FindCategoryByIdUseCase");

const categoryStructure = {
  id: 1,
  name: "Electrónica",
  subcategories: [
    {
      id: 2,
      name: "Computadoras",
      subcategories: [
        { id: 5, name: "Laptops", subcategories: [] },
        { id: 6, name: "Desktops", subcategories: [] },
      ],
    },
    { id: 3, name: "Celulares", subcategories: [] },
    { id: 4, name: "Accesorios", subcategories: [] },
  ],
};

class CategoryController {
  static getPaths(req, res) {
    try {
      const useCase = new GetCategoryPathsUseCase();
      const result = useCase.execute(categoryStructure);
      res.json({ paths: result });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static getById(req, res) {
    try {
      const { id } = req.params;
      const useCase = new FindCategoryByIdUseCase();
      const result = useCase.execute(categoryStructure, parseInt(id, 10));

      if (!result) {
        return res.status(404).json({ message: "Category not found" });
      }

      res.json(result);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}

module.exports = CategoryController;
