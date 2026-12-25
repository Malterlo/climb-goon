# Chalk Up!

A small bouldering demo with a ragdoll climber. Every wall is generated on the spot, so no two runs are the same.

**Play:** https://malterlo.github.io/climb-goon/

- **Drag** hands and feet onto holds of the same colour as the start hold
- **Drag the hips** (or press **W A S D**) to shift body weight. Let go and they hold that lean until your next hand or foot lands
- On a touchscreen, one finger can hold the hips while another moves a hand or foot. Touching empty wall moves the hips too
- Let an arm hang to shake it out. Straight arms and big holds tire you less
- Keep at least **two points of contact** or you fall
- Put both hands on the taped top hold to finish, then enjoy the celebration and your send card (click, **Enter** or **A** skips ahead)
- Top a wall on your first try for a **flash**: the whole crowd rushes in
- Pick a grade on the title screen: **V0, V2, V4 or V6** (keys 1 to 4)
- Every wall is graded after it is built, mostly from its hardest move (harder the more the wall leans), plus a little for how tiring it is. V0 walls are all jugs. The icons in the corner show the grade, the lean, the hold at the crux and how tiring it is. Your send card names the crux. The grades are an estimate; the weights are in `gradeWall`, ready to tune against real climbers
- **Menu** slides the title buttons away for a clear view of the wall, or brings them back (**up / down** on the keyboard or a controller)
- Stuck? The crowd shouts what to do next
- **R** retry, **M** mute, **Tab** pause
- **G** (or **Style** on the title screen and in the pause menu) switches between the cloth doll look and a realistic one
- **T** (or **Hints** in the pause menu) turns hints on or off: hold names, prompts and advice from the crowd
- **V** (**X** on a controller, or **Show me how** in the pause menu) shows the wall being climbed, with a caption for every move, then gives it back to you. Watching first still counts as a flash
- **H** on the title or pause screen (or **X** on a controller) opens **Learn**: hold types, wall angles, route styles and technique for the game and the gym

**Controller** (Xbox layout)

- **Left stick** shifts body weight
- Hold **LB / RB** for the left / right hand, **LT / RT** for the left / right foot. Aim with the **right stick** and let go to place it, with a little aim assist
- **Start** pause, **Y** retry, **A** confirm, **D-pad** or left stick for menus

Each move is rated against the best one available: Buff move, Good beta, Solid, Risky or Blunder.

It is one file with no dependencies: open `index.html` in a browser and it works offline.
The title, closing message and grades and number of walls are in `CLUB` near the top of the script.

## Roadmap

- **A body that helps itself.** Moving one limb makes the rest of the body react: the hips counterbalance a reach, the free leg swings out, the other shoulder and hip turn in, and the planted leg pushes
- **Stretching and tiptoes.** Reaching high lifts the heels first and then stretches the body, for a little extra height
- **Both cost something.** On tiptoes a foot holds less and can slip, worst on small footholds and steep walls. Stretching far loads the hand that stays on, tires it faster and weakens its grip on slopers and sidepulls. Wall reach, ratings and grades have to account for all of this
- **Grades checked by real climbers.** Have experienced climbers grade about 20 walls without seeing ours, then tune the weights in `gradeWall`
