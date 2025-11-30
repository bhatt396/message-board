// Simple in-memory data store
let messages = [
  { id: 1, title: 'Welcome', content: 'Welcome to the message board!', timestamp: new Date() },
  { id: 2, title: 'Hello', content: 'This is a sample message.', timestamp: new Date() }
];

let nextId = 3;

// Get all messages
export const getAllMessages = (req, res) => {
  res.json({ success: true, data: messages });
};

// Get message by ID
export const getMessageById = (req, res) => {
  const { id } = req.params;
  const message = messages.find(m => m.id === parseInt(id));
  
  if (!message) {
    return res.status(404).json({ success: false, message: 'Message not found' });
  }
  
  res.json({ success: true, data: message });
};

// Create a new message
export const createMessage = (req, res) => {
  const { title, content } = req.body;
  
  if (!title || !content) {
    return res.status(400).json({ success: false, message: 'Title and content are required' });
  }
  
  const newMessage = {
    id: nextId++,
    title,
    content,
    timestamp: new Date()
  };
  
  messages.push(newMessage);
  res.status(201).json({ success: true, data: newMessage });
};

// Update a message
export const updateMessage = (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  
  const message = messages.find(m => m.id === parseInt(id));
  
  if (!message) {
    return res.status(404).json({ success: false, message: 'Message not found' });
  }
  
  if (title) message.title = title;
  if (content) message.content = content;
  message.timestamp = new Date();
  
  res.json({ success: true, data: message });
};

// Delete a message
export const deleteMessage = (req, res) => {
  const { id } = req.params;
  const index = messages.findIndex(m => m.id === parseInt(id));
  
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Message not found' });
  }
  
  const deletedMessage = messages.splice(index, 1);
  res.json({ success: true, message: 'Message deleted', data: deletedMessage[0] });
};
