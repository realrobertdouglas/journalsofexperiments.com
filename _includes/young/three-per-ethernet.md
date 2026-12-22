This is the same story as the full entry, told more plainly. The button at the top switches back to the full version, which gives the sources for everything here.

## A plan with a small number in it

On the evening of October 15th 1988, a student at Cornell University in America was starting to write a computer program. A program is a list of instructions that a computer follows. Before he wrote any instructions, he wrote some notes to himself. The first line said: "the goal is to infect about 3 machines per ethernet."

An ethernet was a cable that joined the computers in one laboratory, or on one floor of a building, so that they could send messages to each other. There might be ten computers on it, or a hundred.

To "infect" a computer meant to get a copy of the program running on it without asking the owner. So the plan was for a program that could travel by itself from computer to computer. It would leave about three copies in each place. Three is a small number. Nobody was supposed to notice.

Eighteen days later he let it go. By the next morning it was in thousands of computers, and many of them had stopped working.

This is the story of how three turned into so many, and of why nobody can say exactly how many it was.

## The person who wrote it

His name was Robert Tappan Morris. He had been at Cornell for about two months. Before that he had studied at Harvard, another university, where he used to look for weak places in computers so that they could be mended. People who knew him there were surprised by what he did next.

He worked on the program for a little over two weeks. He told one student that he had found ways into other people's computers. The student asked what he was going to do about it. Nothing, he said. He was just doing it for fun.

He did not ask any of his teachers. Afterwards the university said that they would have helped him set up a proper experiment, if they had known.

## What the Internet was like

In 1988 there were no web pages and hardly anybody had a computer at home that was joined to another one. But the Internet had begun. It linked about sixty thousand computers, mostly in universities, laboratories and some companies.

The people who used it were a bit like the people in a small village. Most of them did the same kind of work. They trusted each other, and many of them did not lock their doors very carefully.

## What was he trying to find out?

This is harder to answer than you might think. He never wrote it down, and people who studied it afterwards gave different answers.

A court of law said that he wanted to show that the network was not safe. The university doubted it. If you want to show people something, they said, you do not hide it, and this program was very good at hiding. They thought he might have been so wrapped up in making it that he never asked himself why.

But you can see two ideas in it, and both of them could be tested.

The first idea was that a program could travel through the whole network by itself.

The second idea was that it could stay small. There would be only a few copies in each place, sitting quietly, using so little of the computer's time that nobody would look.

Remember the second idea. To know whether something is staying small, you have to be able to count it.

## How it was made

The program knew four ways of getting into a computer. Two of them used mistakes in other programs. One used computers that had been set up to trust each other. One was guessing passwords, and it carried a list of more than four hundred words to try.

It hid well. It gave itself the name of an ordinary program. It did not break anything or read anybody's letters. All it did was make copies of itself.

Now came the hard part. How do you stop two copies from settling on the same computer, and then three, and then thirty?

In his notes, Morris had said that the program would need a list of every computer it had reached, always kept up to date. "this is really hard," he wrote.

He never made the list. He used a simpler trick. When a new copy arrived, it called out inside the computer, a bit like knocking on a door. If another copy was already there, it answered. Then the two of them drew lots, and one of them had to stop.

But he saw a problem with this. What if somebody found out about the knock? They could make their computer answer every time, even with no copy inside, and the program would always go away. It would be like leaving a recording of a barking dog behind your front door.

So he added one more rule. One time in every seven, a new copy would not knock at all. It would simply move in and stay for good.

Was one in seven a good number? That depends on something else. If a new copy came to a computer about once a week, one in seven would be fine. The computer would be switched off and on again now and then, and that would clear the copies away. If new copies came all the time, one in seven would be far too many.

Morris did not know how often they would come. He could have found out by trying the program on a few computers that were not joined to anything else. He did not do that.

There was one more thing missing. Once the program was out, it had no way to tell him where it was or how many of it there were. He had no way to tell it to stop. There was one tiny message that it was supposed to send now and then to a computer in California, perhaps to make people think that it came from there. Even that had a mistake in it, and it was never sent.

## The night it went wrong

<figure>
  <img src="/static/img/three-per-ethernet/vax-11-750.jpg" alt="A grey cabinet about the height of a kitchen counter, with a few switches on a dark strip near the top">
  <figcaption>A computer in the 1980s: a VAX-11/750, the same kind as the one at MIT that seems to have been attacked first. Photograph by Dave Fischer, Retro-Computing Society of Rhode Island, 2008, CC BY-SA 3.0.</figcaption>
</figure>

On November 2nd 1988, at about eight o'clock in the evening, the program was set going on a computer at another university, MIT. The court said that Morris chose MIT so that nobody would know that it came from Cornell. Then he went out to dinner.

The new copies did not come once a week. They came again and again. Each copy tried every other computer it could find nearby. And no copy remembered which computers had been tried already. So the same computer was visited over and over by all its neighbours, and one visit in every seven left behind a copy that would never go away.

The other copies did not go away quickly either. A copy that had lost the draw kept on working for some time before it stopped.

At the University of Utah, people wrote down what happened to their big computer, minute by minute. They measured how busy it was with a number called the load. On an ordinary evening the load was about one or two. This is what it did that night:

- At 11:49 the program got in.
- At 12:21 the load was 5, and the computer was getting slow.
- At 1:01 it was 16.
- At 1:06 there were a hundred programs all trying to run at once, and nobody could use it.
- At 1:20 a man named Jeff Forys got rid of the copies.
- At 1:41 they were back, and the load was 27.
- At 1:49 he switched the whole computer off.
- At 2:21 it was on again, and the load was 37.

<figure>
  <img src="/static/img/three-per-ethernet/utah-load-3-november-1988.svg" alt="A chart of how busy one computer was through the night. An ordinary evening is a thin band near zero. The readings climb from 5 to 7, 16, 27 and 37">
  <figcaption>How busy the Utah computer was, on the night of November 2nd and 3rd 1988. The thin grey band near the bottom is an ordinary evening. Drawn from the times and readings that Donn Seeley of the University of Utah wrote down.</figcaption>
</figure>

After dinner Morris came back to see how his program was getting on. His friends said later that it had spread so far that the network was jammed. He could not get through to the other computers, so he could not watch it and he could not stop it.

## "I'm sorry"

Late that night he telephoned two friends at Harvard, Paul Graham and Andrew Sudduth. At half past two in the morning he called Sudduth again. He wanted to send a message to everybody, to say sorry and to explain how to keep the program out. He seemed to feel that he had made a huge mistake.

At 3:34 in the morning Sudduth sent the message. He did not put his own name on it, or Morris's. It said: "There may be a virus loose on the internet. Here is the gist of a message I got: I'm sorry." Then it gave three steps for stopping the program. All three were right. It ended: "Hope this helps, but more, I hope it is a hoax." A hoax is a trick or a joke.

It was good advice, and it came at just the right time. Nobody outside had yet worked out all the ways in.

But the message had to travel along the same network that the program had jammed. It got as far as one computer that passed messages on, and that computer was cut off for most of the trouble. The message sat there all through Thursday and all through Friday. It reached most people on Saturday morning, more than two days later.

By then nobody needed it.

## The people who stopped it

All over the country people had been up all night. In California two students came back from dinner and saw something trying to get into their computer, again and again. It was much too fast to be a person. One of them, Phil Lapsley, said that this was how they knew it was a program.

At MIT a man named Pascal Chesnais thought at first that somebody's program had gone wrong by accident. He and his friends stopped it, and went out for dinner and ice cream. When they came back, they saw what it really was.

Teams in California, at MIT and in other places took the program to pieces to see how it worked, and sent each other the answers. By late on Thursday night, November 3rd, they had mended both of the mistakes that it used. By Friday evening most of the computers were clean.

Some places had pulled out their network cables to keep the program away. That made sense. But it also meant that the repairs could not reach them, because the repairs came by the network too.

Early on Friday morning the team at MIT did something interesting. They took two computers and a third one to listen in, fenced them off from the rest of the network, let the program run there, and watched it. That was the experiment that could have been done at the very beginning.

## How many?

You may read that the program infected six thousand computers. Here is where that number came from.

On Thursday night a television crew came to MIT and asked two people there how many computers had been hit. Nobody knew. They said that there were about sixty thousand computers on the Internet. They said that perhaps one in ten of the computers at MIT had caught it. That part, their friends wrote later, "was a pure guess."

One tenth of sixty thousand is six thousand. The number went into the news, and it has stayed there ever since.

Later some people tried to do better. A scientist named Clifford Stoll asked around, and he thought that it was between two and three thousand. Other people got other answers. Nobody could check, because the way to cure a computer was to turn it off and on again, and that wiped away every sign that the program had been there.

Paul Graham, one of the friends on the telephone that night, wrote about it many years later. No one knows how many it was, he said, "but people like numbers."

## What happened to him

The newspapers found out Morris's name within two days. Cornell looked into what he had done. It said that he had not meant to hurt anything, but that he should have thought about what would happen. He had to leave the university for at least a year.

Then he was taken to court. There was a new law against getting into other people's computers, and in January 1990 he became the first person to be found guilty under it. He did not go to prison. He had to pay about ten thousand dollars, do 400 hours of work for the community, and be watched over by the court for three years.

He asked a higher court to change this. He said that he had never meant to do any damage. The judges said that this was not the question. He had meant to go into computers where he was not allowed, and that was enough.

Today he works at MIT, the place where he had set his program going, and he teaches there.

The people who looked after the Internet learned something too. On the night of November 2nd, those who found the program in their computers had not known whom to call. So a special team was set up for the next time.

## What it teaches

What does this story teach? A few plain things.

**If you want something to stay small, you need a way to count it.** Morris's own notes said that the program needed a list of every copy. The list was hard to make, so he left it out. After that, nobody could tell how many copies there were, not even him.

**A guess can hide inside a number.** One in seven looks exact. But it was only right if new copies came once in a while, and nobody had checked how often they would come. When you see a number, ask what else has to be true for it to work.

**Try it small first.** A few computers in one room, joined to nothing else, would very likely have shown the trouble in an hour or two. The only things spoiled would have been his own.

**Other people's things are not your laboratory.** People all over the country became part of this experiment without being asked. Many of them lost a day or two of work, or a night's sleep. Morris had not meant any harm, and it happened all the same.

**Have a way to stop.** Before you start something that can run by itself, make sure that you can switch it off. The only thing that Morris could send after his program was a letter, and the letter got stuck.

**Ask where a number came from.** People have been repeating "six thousand" ever since 1988. It began as a guess for a television crew.

So the lesson is simple. Before you let something go, know how you will watch it and how you will stop it. And when somebody tells you how many, ask them who counted.
