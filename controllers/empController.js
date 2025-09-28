const Employee = require('../model/empModel');
const Department = require('../model/departmentModel');
const sendResponse = require('../config/response');
const { Op } = require("sequelize");
const {Sequelize} = require("sequelize");


// Create Employee
async function create(req, res) {
  try {
    const emp = await Employee.create(req.body);
    return sendResponse(res, 201, emp, "Employee created successfully");
  } catch (error) {
    return sendResponse(res, 500, null, error.message);
  }
}

// Get All
async function getAll(req, res) {
  try {
    const emps = await Employee.findAll();
    return sendResponse(res, 200, emps);
  } catch (error) {
    return sendResponse(res, 500, null, error.message);
  }
}

// Get by ID
async function getEmpId(req, res) {
  try {
    const emp = await Employee.findByPk(req.params.id);
    if (!emp) {
      return sendResponse(res, 404, null, "Employee not found");
    }
    return sendResponse(res, 200, emp);
  } catch (error) {
    return sendResponse(res, 500, null, error.message);
  }
}


//Get employees with dept and joins
async function getAllWithDept(req, res) {
  try {
    //join type
    const joinType = (req.query.join || 'inner');
    const requiredOption = joinType === 'left' ? false : true;

   //Age filter
    const {age, age_gt, age_lt, age_max, age_min} = req.query;

   //emp where condition after innerjoin
    let whereCondition = {};

    if (age) {
      whereCondition.age = Number(age);
    }

    if (age_gt) {
      whereCondition.age = {...whereCondition.age, [Op.gt]: age_gt };
    }

    if (age_lt) {
      whereCondition.age = {...whereCondition.age, [Op.lt]: age_lt };
    }

    if (age_max && age_min) {
      whereCondition.age = {[Op.between]: [age_min, age_max]};
    }

    //sortBy and order
    const sortBy = req.query.sortBy || "id";
    const order = req.query.order || "ASC";
    let orderArray = null;
    if(sortBy || order)
      orderArray= [[sortBy, order.toUpperCase()]];

    //searching using like
    const search = req.query.search;
    if(search)
      whereCondition.name = { [Op.like]: `%${search}%`};

    // Dept filter // handle multiple depts as well
    const deptFilter = req.query.dept ? req.query.dept.split(",") : null;

    //check emp with null dept
    const deptNull = req.query.deptnull === "true";

    whereCondition = { ...whereCondition }; 

    let include = [{
    model: Department,
    attributes: ['deptName'],
    required: requiredOption, 
    }];

    if (deptFilter && deptNull) {
       whereCondition = {
      ...whereCondition,
      [Op.or]: [
        { '$Department.deptName$': { [Op.in]: deptFilter } },
        { departmentId: { [Op.is]: null } }
      ]
    };
    } else if (deptFilter) {
        whereCondition = {
        ...whereCondition,
        '$Department.deptName$': { [Op.in]: deptFilter }
    };
  include.required = requiredOption; 
} else if (deptNull) {
  whereCondition = {
    ...whereCondition,
    departmentId: { [Op.is]: null }
  };
}

   
//Query
    const emps = await Employee.findAll({
      where: whereCondition,
      include,
      order: orderArray
    });
    const result = emps.map(emp => ({
      id: emp.id,
      name: emp.name,
      age: emp.age,
      deptName: emp.Department ? emp.Department.deptName : null 
    }));

    return sendResponse(res, 200, result);

  } catch (error) {
    return sendResponse(res, 500, null, error.message);
  }
}


// Get emp count group by departmentId
async function getEmpCount(req,res){
  try{
      const empCounts = await Employee.findAll({
        attributes: [
          "departmentId",
          [Sequelize.fn("Count", Sequelize.col("departmentId")), "Employees_count"],
        ],
        group: "departmentId",
      });
      return sendResponse(res, 200, empCounts, "Successfully counted Employees in each Departments");
  } catch(error){
    return sendResponse(res, 400, null, error.message);
  }
}

// get average age of emp per department
async function getAvgAge(req,res){
  try{
    const avgAge = await Employee.findAll({
      attributes: [
        "departmentId",
        [Sequelize.fn("Avg", Sequelize.col("age")), "Avg_age"],
      ],
      group: "departmentId",
    });
    return sendResponse(res, 200, avgAge, "Successfully calculated average age of Employees in each Departments");
  }  catch(error){
    return sendResponse(res, 400, null, error.message);
  }
}

// Update - PUT
async function putEmp(req, res) {
  try {
    const emp = await Employee.findByPk(req.params.id);
    if (!emp) {
      return sendResponse(res, 404, null, "Employee not found");
    }
    const fields = ['name', 'age', 'departmentId'];
    const newData = {};
    for (const field of fields) {
      newData[field] = req.body[field] ?? null;
    }

    const updated = await emp.update(newData);
    return sendResponse(res, 200, updated, "Employee updated successfully");
  } catch (error) {
    return sendResponse(res, 500, null, error.message);
  }
}

// Partial Update - PATCH
async function patchEmp(req, res) {
  try {
    const emp = await Employee.findByPk(req.params.id);
    if (!emp) {
      return sendResponse(res, 404, null, "Employee not found");
    }
    const updated = await emp.update(req.body);
    return sendResponse(res, 200, updated, "Employee partially updated");
  } catch (error) {
    return sendResponse(res, 500, null, error.message);
  }
}

// Delete Employee
async function deleteEmp(req, res) {
  try {
    const emp = await Employee.findByPk(req.params.id);
    if (!emp) {
      return sendResponse(res, 404, null, "Employee not found");
    }
    await emp.destroy();
    return sendResponse(res, 200, null, "Employee deleted");
  } catch (error) {
    return sendResponse(res, 500, null, error.message);
  }
}

module.exports = {
  create,
  getAll,
  getEmpId,
  getEmpCount,
  getAvgAge,
  putEmp,
  patchEmp,
  deleteEmp,
  getAllWithDept
};


