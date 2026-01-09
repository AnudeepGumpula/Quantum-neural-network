# Quantum Neural Network Explorer

An interactive web application for exploring and visualizing quantum neural networks in action.

![Quantum Neural Network](https://img.shields.io/badge/Quantum-ML-purple)
![React](https://img.shields.io/badge/React-18-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Features

- **Interactive Training**: Watch quantum circuits learn to classify data in real-time
- **Multiple Datasets**: Experiment with different patterns (Circles, XOR, Spiral)
- **Live Visualizations**: 
  - Decision boundary visualization
  - Bloch sphere quantum state representation
  - Quantum circuit diagram
- **Performance Metrics**: Compare quantum vs classical neural network accuracy
- **Educational**: Learn about superposition, entanglement, and quantum gates

## 🚀 Demo

[Live Demo](https://your-username.github.io/quantum-neural-network) *(Add your GitHub Pages link here)*

## 📸 Screenshots

*(Add screenshots here after deployment)*

## 🛠️ Technologies Used

- **React** - UI framework
- **Tailwind CSS** - Styling (via CDN)
- **HTML5 Canvas** - Visualizations
- **Lucide React** - Icons

## 🎯 Use Cases

- **Students**: Learn quantum computing concepts visually
- **Educators**: Demonstrate quantum ML in classrooms
- **Developers**: Understand quantum algorithms before diving into frameworks like Qiskit
- **Researchers**: Quick prototyping and concept visualization

## 📦 Installation & Setup

### Option 1: Run Locally (Simple)

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/quantum-neural-network.git
   cd quantum-neural-network
   ```

2. Open `index.html` in your browser:
   ```bash
   # On Mac
   open index.html
   
   # On Linux
   xdg-open index.html
   
   # On Windows
   start index.html
   ```

### Option 2: Run with Local Server

1. Using Python:
   ```bash
   python -m http.server 8000
   # Visit http://localhost:8000
   ```

2. Using Node.js:
   ```bash
   npx serve
   ```

## 📖 How It Works

### Quantum Neural Network Basics

The app simulates a parameterized quantum circuit that learns to classify data:

1. **Data Encoding**: Input data (x, y coordinates) is encoded into quantum states
2. **Quantum Gates**: Parameterized rotation gates (Ry, Rz) with trainable angles
3. **Entanglement**: CNOT gates create quantum correlations between qubits
4. **Measurement**: Quantum states collapse to classical outputs for classification
5. **Training**: Parameters update via gradient descent to minimize classification error

### Key Quantum Concepts

- **Superposition**: Qubits exist in multiple states simultaneously
- **Entanglement**: Quantum correlations enable complex pattern recognition
- **Parameterized Gates**: Rotation angles adjust during training (like neural network weights)
- **Bloch Sphere**: Visual representation of single-qubit quantum states

## 🎮 Usage

1. **Select a Dataset**: Choose from Concentric Circles, XOR Pattern, or Spiral
2. **Click Train**: Watch the quantum circuit learn over 100 epochs
3. **Observe**:
   - Decision boundary changes (background colors)
   - Accuracy improvements
   - Quantum state evolution on Bloch sphere
4. **Reset**: Start fresh with new random parameters
5. **Experiment**: Try different datasets to see quantum learning in action

## 🗺️ Roadmap

- [ ] Add custom dataset upload
- [ ] Export trained models as Qiskit code
- [ ] More quantum circuit architectures
- [ ] Multi-class classification support
- [ ] Real quantum hardware integration (IBM Quantum API)
- [ ] Tutorial mode for beginners
- [ ] Performance comparison charts
- [ ] Sharing trained models via URL

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by quantum computing research and education initiatives
- Built to make quantum machine learning accessible to everyone
- Special thanks to the quantum computing community

## 📧 Contact

Your Name - [@your_twitter](https://twitter.com/your_twitter)

Project Link: [https://github.com/your-username/quantum-neural-network](https://github.com/your-username/quantum-neural-network)

## ⭐ Star History

If you find this project useful, please consider giving it a star!

---

**Made with ❤️ and quantum superposition**