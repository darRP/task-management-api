const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const authenticate = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');

router.use(authenticate);

router.get('/', taskController.getAll.bind(taskController));
router.get('/my-tasks', taskController.getMyTasks.bind(taskController));
router.get('/:id', taskController.getById.bind(taskController));
router.get('/assigned/:userId', taskController.getByAssignedUser.bind(taskController));

router.post('/', authorize('ADMIN'), taskController.create.bind(taskController));
router.put('/:id', authorize('ADMIN'), taskController.update.bind(taskController));
router.delete('/:id', authorize('ADMIN'), taskController.delete.bind(taskController));

router.patch('/:id/status', taskController.updateStatus.bind(taskController));
router.post('/:id/comments', taskController.addComment.bind(taskController));

module.exports = router;
