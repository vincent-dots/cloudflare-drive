# Contributing Guide

Thank you for your interest in contributing to this project! This guide will help you get started.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Documentation Standards](#documentation-standards)
- [Testing Guidelines](#testing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors, regardless of background or identity.

### Expected Behavior

- Be respectful and considerate
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

### Unacceptable Behavior

- Harassment, discrimination, or offensive comments
- Trolling or insulting/derogatory comments
- Publishing others' private information
- Any conduct that could reasonably be considered inappropriate

## Getting Started

### Prerequisites

Before you begin, ensure you have:

- Git installed
- A GitHub account
- Familiarity with the project's purpose and structure

### Setting Up Your Development Environment

1. **Fork the repository**

   Click the "Fork" button on the repository page.

2. **Clone your fork**

   ```bash
   git clone https://github.com/YOUR-USERNAME/PROJECT-NAME.git
   cd PROJECT-NAME
   ```

3. **Add upstream remote**

   ```bash
   git remote add upstream https://github.com/ORIGINAL-OWNER/PROJECT-NAME.git
   ```

4. **Install dependencies**

   ```bash
   # Add installation commands as needed
   # npm install
   # pip install -r requirements.txt
   ```

5. **Verify setup**

   ```bash
   # Run tests to verify setup
   # npm test
   # pytest
   ```

## Development Workflow

### Branch Naming Convention

Use descriptive branch names that follow this pattern:

- `feature/description` - For new features
- `fix/description` - For bug fixes
- `docs/description` - For documentation updates
- `refactor/description` - For code refactoring
- `test/description` - For test additions or updates

Examples:
- `feature/add-user-authentication`
- `fix/resolve-memory-leak`
- `docs/update-api-documentation`

### Making Changes

1. **Create a new branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**

   - Write clear, concise code
   - Follow the project's coding standards
   - Add or update tests as needed
   - Update documentation

3. **Commit your changes**

   ```bash
   git add .
   git commit -m "Add clear, descriptive commit message"
   ```

   **Commit Message Guidelines:**
   - Use present tense ("Add feature" not "Added feature")
   - Keep the first line under 50 characters
   - Provide detailed description if needed
   - Reference issues and PRs when relevant

   Example:
   ```
   Add user authentication feature

   - Implement JWT token generation
   - Add login and logout endpoints
   - Update user model with password hashing
   - Add authentication middleware

   Closes #123
   ```

4. **Keep your branch updated**

   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

5. **Push your changes**

   ```bash
   git push origin feature/your-feature-name
   ```

## Coding Standards

### General Principles

1. **Write Clean Code**
   - Keep functions small and focused
   - Use meaningful variable and function names
   - Avoid deep nesting
   - Remove commented-out code

2. **Follow DRY (Don't Repeat Yourself)**
   - Extract common functionality into reusable functions
   - Create utility modules for shared code

3. **KISS (Keep It Simple, Stupid)**
   - Prefer simple solutions over complex ones
   - Write code that's easy to understand and maintain

### Code Style

#### JavaScript/TypeScript

```javascript
// Use const/let, not var
const MAX_RETRY_COUNT = 3;
let retryCount = 0;

// Use arrow functions for callbacks
array.map(item => item.value);

// Use async/await over promises when possible
async function fetchData() {
  try {
    const response = await fetch(url);
    return await response.json();
  } catch (error) {
    console.error('Fetch error:', error);
    throw error;
  }
}

// Use descriptive names
function calculateUserAge(birthDate) {
  const today = new Date();
  const birth = new Date(birthDate);
  return today.getFullYear() - birth.getFullYear();
}
```

#### Python

```python
# Follow PEP 8 style guide
# Use snake_case for functions and variables
def calculate_user_age(birth_date):
    """Calculate user age from birth date.
    
    Args:
        birth_date: Date of birth as datetime object
        
    Returns:
        int: Age in years
    """
    today = datetime.now()
    return today.year - birth_date.year

# Use type hints
def process_data(data: List[Dict[str, Any]]) -> pd.DataFrame:
    return pd.DataFrame(data)

# Use list comprehensions when appropriate
squares = [x**2 for x in range(10)]
```

### Error Handling

Always handle errors appropriately:

```javascript
// Good
try {
  const result = await riskyOperation();
  return result;
} catch (error) {
  console.error('Operation failed:', error);
  // Handle or rethrow with context
  throw new Error(`Failed to perform operation: ${error.message}`);
}

// Bad
try {
  const result = await riskyOperation();
} catch (error) {
  // Empty catch block - don't do this!
}
```

## Documentation Standards

### Code Documentation

1. **Add JSDoc/Docstring comments** for all public functions

   ```javascript
   /**
    * Calculates the sum of two numbers.
    * 
    * @param {number} a - The first number
    * @param {number} b - The second number
    * @returns {number} The sum of a and b
    * @throws {TypeError} If parameters are not numbers
    * @example
    * const result = add(2, 3); // returns 5
    */
   function add(a, b) {
     if (typeof a !== 'number' || typeof b !== 'number') {
       throw new TypeError('Parameters must be numbers');
     }
     return a + b;
   }
   ```

2. **Document complex algorithms**

   Add comments explaining the "why" not just the "what"

   ```javascript
   // Using binary search for O(log n) time complexity
   // instead of linear search for large datasets
   function binarySearch(arr, target) {
     // Implementation
   }
   ```

3. **Update API documentation**

   When adding new public APIs, update `API.md` with:
   - Function signature
   - Parameter descriptions
   - Return value description
   - Usage examples
   - Error conditions

### README Updates

Update the README when:
- Adding new features
- Changing installation steps
- Modifying usage instructions
- Updating dependencies

## Testing Guidelines

### Writing Tests

1. **Test Coverage**
   - Aim for 80%+ code coverage
   - Test both happy paths and edge cases
   - Include error condition tests

2. **Test Structure**

   ```javascript
   describe('TestFileReader', () => {
     describe('readFile', () => {
       it('should read file content successfully', async () => {
         const content = await readTestFile();
         expect(content).toBe('This is atest!\n');
       });

       it('should throw error when file does not exist', async () => {
         await expect(readTestFile('/nonexistent'))
           .rejects.toThrow('File not found');
       });
     });
   });
   ```

3. **Test Naming**
   - Use descriptive test names
   - Format: "should [expected behavior] when [condition]"

### Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- path/to/test.spec.js

# Run tests in watch mode
npm test -- --watch
```

## Pull Request Process

### Before Submitting

1. ✅ Code follows project style guidelines
2. ✅ All tests pass
3. ✅ New tests added for new functionality
4. ✅ Documentation updated
5. ✅ Commit messages are clear and descriptive
6. ✅ Branch is up to date with main

### Submitting a Pull Request

1. **Push your branch** to your fork

2. **Open a Pull Request** on GitHub

3. **Fill out the PR template**

   ```markdown
   ## Description
   Brief description of changes

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update

   ## Testing
   Describe how you tested your changes

   ## Checklist
   - [ ] Code follows style guidelines
   - [ ] Self-review completed
   - [ ] Comments added for complex code
   - [ ] Documentation updated
   - [ ] Tests added/updated
   - [ ] All tests pass
   ```

4. **Respond to feedback**
   - Address reviewer comments
   - Make requested changes
   - Push updates to your branch

### PR Review Process

- At least one maintainer must approve
- All CI checks must pass
- Resolve all conversations
- Keep PR focused and reasonably sized

### After Merge

1. Delete your feature branch
   ```bash
   git branch -d feature/your-feature-name
   git push origin --delete feature/your-feature-name
   ```

2. Update your local main branch
   ```bash
   git checkout main
   git pull upstream main
   ```

## Issue Reporting

### Before Creating an Issue

1. **Search existing issues** to avoid duplicates
2. **Check documentation** - the answer might already be there
3. **Try the latest version** - the issue might be fixed

### Creating a Good Issue

Include:

1. **Clear title** describing the issue
2. **Detailed description**
   - What you expected to happen
   - What actually happened
   - Steps to reproduce
3. **Environment details**
   - OS version
   - Node/Python/etc. version
   - Relevant dependencies
4. **Code samples** (if applicable)
5. **Error messages** (full stack traces)
6. **Screenshots** (if relevant)

### Issue Template

```markdown
**Description**
A clear description of the issue

**Steps to Reproduce**
1. Step one
2. Step two
3. See error

**Expected Behavior**
What you expected to happen

**Actual Behavior**
What actually happened

**Environment**
- OS: [e.g., Ubuntu 20.04]
- Version: [e.g., 1.0.0]
- Node: [e.g., 14.17.0]

**Additional Context**
Any other relevant information
```

## Questions?

If you have questions about contributing:

1. Check the [README](./README.md)
2. Review the [API documentation](./API.md)
3. Look at [examples](./EXAMPLES.md)
4. Open a discussion on GitHub
5. Contact maintainers

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in relevant documentation

Thank you for contributing! 🎉

---

**Last Updated**: 2025-10-17
