const express = require('express');
const router = express.Router();
const { createGroup, deleteGroup, updateGroup, getGroupById } = require('../controllers/group');

// Route to create a new group
router.post('/creategroups', createGroup);

// Route to delete a group by ID
router.delete('/delete/:groupId', deleteGroup);

// Route to update a group by ID
router.put('/update/:groupId', updateGroup);

// Route to get a group by ID
router.get('/allgroups', getGroupById);

// Route to get a group by ID
router.get('/groupbyId/:groupId', getGroupById);

module.exports = router;
