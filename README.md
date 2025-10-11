# Rock Paper Scissors DOM Game

A classic Rock Paper Scissors game built with HTML, CSS, and JavaScript using DOM manipulation. Play against the computer and track your wins, losses, and ties with persistent score storage.

## 🎮 Features

- **Interactive Gameplay**: Click on Rock, Paper, or Scissors buttons to make your move
- **Computer Opponent**: Random computer moves for fair gameplay
- **Score Tracking**: Persistent score tracking using localStorage
- **Visual Feedback**: 
  - Images for each move (Rock, Paper, Scissors)
  - Visual display of both player and computer moves
  - Score display showing wins, losses, and ties
- **Game Controls**:
  - Score button to view current statistics in console
  - Reset Score button to clear all scores

## 🚀 How to Play

1. Open `rps-dom.html` in your web browser
2. Click on one of the three buttons (Rock, Paper, or Scissors) to make your move
3. The computer will randomly select its move
4. The game will determine the winner and update the score
5. Your moves and the computer's moves will be displayed visually
6. Use the "Score" button to view detailed statistics in the browser console
7. Use the "Reset Score" button to clear all scores and start fresh

## 📁 Project Structure

```
rps-dom/
├── rps-dom.html          # Main HTML file
├── script.js            # JavaScript game logic
├── style.css            # CSS styling
├── imgs/                # Game images
│   ├── rock.png
│   ├── paper.png
│   └── scissors.png
└── README.md            # This file
```

## 🛠️ Technologies Used

- **HTML5**: Structure and layout
- **CSS3**: Styling and visual effects
- **JavaScript**: Game logic and DOM manipulation
- **localStorage**: Persistent score storage

## 🎯 Game Rules

- **Rock** beats **Scissors**
- **Paper** beats **Rock**
- **Scissors** beats **Paper**
- Same moves result in a **Tie**

## 💾 Score Persistence

The game uses browser localStorage to save your score between sessions. Your wins, losses, and ties will be remembered even after closing and reopening the browser.

## 🎨 Styling Features

- Dark theme with white text
- Circular images with white borders
- Hover effects on buttons
- Responsive design
- Visual move indicators

## 🔧 Setup Instructions

1. Clone or download this repository
2. Ensure all files are in the same directory
3. Open `rps-dom.html` in any modern web browser
4. Start playing!

## 📝 Code Structure

### JavaScript Functions

- `rock()`, `paper()`, `scissors()`: Handle player moves
- `computerMove()`: Generates random computer moves
- `scoreTracker()`: Updates and saves scores
- `moves()`: Displays visual move indicators
- `scoreButton()`: Shows score in console
- `resetScoreButton()`: Clears all scores

### CSS Classes

- `.rps-button`: Styling for game buttons
- `.rps`: Styling for move images
- `.move-img`: Base styling for move indicators
- `.move-img.active`: Shows active moves

## 🌐 Live Demo

**Play the game online**: [Rock Paper Scissors DOM Game](https://sanjeev2007.github.io/JavaScript/rps-dom/rps-dom.html)

You can also run it locally by simply opening the `rps-dom.html` file in your browser. No additional setup or dependencies required!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Enjoy playing Rock Paper Scissors! 🪨📄✂️
