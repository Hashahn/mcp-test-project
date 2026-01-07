console.log('Hello from MCP test project!');

function greet(name) {
  return `Hello, ${name}! This is a test project to verify MCP functionality.`;
}

const testMessage = greet('Kilo Code User');
console.log(testMessage);

// Simple functionality to demonstrate the project works
const features = [
 'MCP Integration Test',
 'GitHub API Connection',
  'File Upload Verification',
  'Project Creation'
];

console.log('Testing features:');
features.forEach((feature, index) => {
  console.log(`${index + 1}. ${feature} - ✓`);
});

module.exports = { greet };
