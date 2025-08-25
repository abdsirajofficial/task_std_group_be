const Group = require("../model/groupModel");
const Student = require("../model/studentModel"); 

const generateGroupId = () => {
  return Math.floor(Math.random() * 10000); 
};


// Function to create a new group
const createGroup = async (req, res) => {
  const { taskName, fromDate, toDate, students } = req.body;

  if (!taskName || !fromDate || !toDate || !students || students.length === 0) {
    return res.status(400).json({
      error:
        "Task name, from date, to date, and at least one student are required",
    });
  }

  try {
  
    const groupId = generateGroupId();
    const group = new Group({
      groupId,
      taskName,
      fromDate,
      toDate,
      students,
    });

    const savedGroup = await group.save();

    const studentIds = group.students.map((student) => student.studentid);
    await Student.deleteMany({ studentid: { $in: studentIds } });

    res.status(201).json(savedGroup);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "An error occurred while creating the group" });
  }
};

// Function to delete a group by ID
const deleteGroup = async (req, res) => {
  const groupId = req.params.groupId;
  try {
    const group = await Group.findOne({ groupId })

    if (!group) {
      return res.status(404).json({ error: "Group not found" });
    }

    const students = group.students;
    await Student.insertMany(students);

    const deletedGroup = await Group.findOneAndDelete({ groupId });

    res.json({
      message: "Group deleted successfully and students added back",
      deletedGroup,
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "An error occurred while deleting the group" });
  }
};

// Function to update a group by ID
const updateGroup = async (req, res) => {
  const groupId = req.params.groupId;
  const { taskName, fromDate, toDate, students } = req.body;

  try {
    const group = await Group.findOne({ groupId });

    if (!group) {
      return res.status(404).json({ error: "Group not found" });
    }

    group.taskName = taskName || group.taskName;
    group.fromDate = fromDate || group.fromDate;
    group.toDate = toDate || group.toDate;
    group.students = students;

    const updatedGroup = await group.save();

    const studentIds = students.map((student) => student.studentid);
    await Student.deleteMany({ studentid: { $in: studentIds } });

    // Send the updated group as a response
    res.json(updatedGroup);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "An error occurred while updating the group" });
  }
};


// Function to get a group by ID
const getsGroupById = async (req, res) => {
    const groupId = req.params.id;

    try {
        const group = await Group.findOne({ groupId });

        if (!group) {
            return res.status(404).json({ error: 'Group not found' });
        }
        res.json(group);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'An error occurred while fetching the group' });
    }
};

// Function to get all students
const getGroupById = async (req, res) => {
  try {
    const group = await Group.find();
    res.json(group);
  } catch (error) {
    res
      .status(500)
      .json({ error: "An error occurred while fetching students" });
  }
};

module.exports = {
  createGroup,
  deleteGroup,
  updateGroup,
  getGroupById,
  getsGroupById,
};
