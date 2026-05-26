# Node.js People Management System

A powerful and efficient command-line application for managing people records with add, read, delete, and list operations built with Node.js.

## 🎯 Features

- ✅ **Add Person** - Add new people records with complete information
- ✅ **List All** - Display all people records in a formatted view
- ✅ **Read Person** - Retrieve specific person details by ID
- ✅ **Delete Person** - Remove person records by ID
- ✅ **Data Persistence** - All data is stored in JSON format
- ✅ **Duplicate Prevention** - Prevents adding duplicate IDs

## 📋 Prerequisites

- Node.js (v12 or higher)
- npm (Node Package Manager)

## 🚀 Installation

1. Clone the repository:
```bash
git clone https://github.com/Janaelpardisi/Node.js-People-Management-System.git
cd Node.js-People-Management-System
```

2. Install dependencies:
```bash
npm install
```

## 💻 Usage

Run the application with the following commands:

### List All People
```bash
node app.js list
```
Displays all people with their first name, last name, and city.

**Output Example:**
```
Ahmed Mohamed Cairo
Maged Galal Cairo
```

### Add a New Person
```bash
node app.js add --fname "John" --lname "Doe" --city "Alexandria" --age 30 --id 3
```

**Parameters:**
- `--fname` (required) - First name
- `--lname` (required) - Last name
- `--city` (optional) - City of residence
- `--age` (optional) - Age
- `--id` (optional) - Unique identifier

### Read a Specific Person
```bash
node app.js read --id 1
```

**Parameters:**
- `--id` (required) - The ID of the person to retrieve

### Delete a Person
```bash
node app.js delete --id 1
```

**Parameters:**
- `--id` (required) - The ID of the person to delete

## 📁 Project Structure

```
Node.js-People-Management-System/
├── app.js                 # Main application entry point
├── data.js               # Data management functions
├── data11.json           # Database file (JSON format)
├── package.json          # Project dependencies
└── README.md             # This file
```

## 📦 Dependencies

- **yargs** - Command-line argument parser for handling CLI commands

## 🔧 Technologies Used

- Node.js
- JavaScript (ES6+)
- JSON (Data Storage)
- File System (fs module)

## 📝 Data Structure

Each person record contains:
```json
{
  "id": 1,
  "fname": "Ahmed",
  "lname": "Mohamed",
  "city": "Cairo",
  "age": 25
}
```

## ⚠️ Important Notes

- IDs must be unique - attempting to add a duplicate ID will result in an error
- Data is stored in `data11.json` file
- The application automatically creates the JSON file if it doesn't exist
- All changes are persistent and saved to the file system

## 🛠️ Future Enhancements

- Database integration (MongoDB/MySQL)
- User authentication
- Search and filter capabilities
- Export to CSV functionality
- Web interface with Express.js
- API endpoints for remote access

## 👨‍💻 Author

**Janaelpardisi**

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or issues, please open an issue on GitHub.

---

**Happy Coding! 🚀**
