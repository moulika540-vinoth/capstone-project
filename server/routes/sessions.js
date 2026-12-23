const router = require('express').Router();
const Session = require('../models/StudySession');
router.use(require('../middleware/auth'));

// Only these fields can be set by the client (never "user")
const pick = body => Object.fromEntries(
  ['subject', 'topic', 'studyDate', 'duration', 'reminderTime', 'status']
    .filter(k => body?.[k] !== undefined).map(k => [k, body[k]]));
const mine = req => ({ _id: req.params.id, user: req.userId });
const send = (res, doc) => doc ? res.json(doc) : res.status(404).json({ message: 'Session not found' });

router.get('/', async (req, res) => res.json(await Session.find({ user: req.userId }).sort({ studyDate: 1, reminderTime: 1 })));
router.get('/:id', async (req, res) => send(res, await Session.findOne(mine(req))));
router.post('/', async (req, res) => res.status(201).json(await Session.create({ ...pick(req.body), user: req.userId })));
router.put('/:id', async (req, res) => send(res, await Session.findOneAndUpdate(mine(req), pick(req.body), { new: true, runValidators: true })));
router.delete('/:id', async (req, res) => send(res, await Session.findOneAndDelete(mine(req))));

module.exports = router;
