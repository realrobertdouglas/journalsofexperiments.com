This is the same story as the full entry, told more plainly. The button at the top switches back to the full version, which gives the sources for everything here.

On the morning of June 4th 1996 a man named Paul Murdin stood on a balcony in French Guiana, in South America, and listened to a rocket that no longer existed.

He was an astronomer from Britain. The launch pad was 8 kilometres away. He had just watched a new rocket, the first Ariane 5, rise above the trees on three bright engines. He had watched it climb, lean over and blow up.

Light is so fast that he saw all this as it happened. Sound is much slower. It needs more than twenty seconds to cross 8 kilometres. So when the pieces were already falling out of the sky, the noise of the rocket was still on its way to him. He wrote that he heard the launch all over again, like "a ghostly invisible rocket". It climbed and climbed, and then there was a sharp crack.

The rocket had flown for only about half a minute. It carried two guidance units, so that if one failed the other could take over. Both had stopped at almost the same moment, and neither of them was broken. What stopped them was a sum that nobody needed any more, and an answer that was bigger than 32,767.

This is the story of that sum.

## Who ran it

The rocket belonged to the European Space Agency, or ESA. Fourteen countries belonged to it by 1996. ESA had decided in 1987 to build a new rocket called Ariane 5. It was to be bigger than Ariane 4, the rocket that was doing the work when this story takes place.

The French space agency ran the work, and many companies made the parts. One company made the guidance units. The people who looked into the accident later did not name that company. They said that it had done what it was asked, so this story does not name it either.

On top of the first Ariane 5 were four satellites, all alike, called Cluster. A satellite is a machine that goes round the Earth. These four were going to fly together and study the place where the wind of tiny particles from the Sun meets the Earth's magnetic field. Scientists had been working on them for about ten years. Nobody likes to be on the first flight of a new rocket. But the flight was free, and without a free flight Cluster would have cost too much.

## What they were trying to find out

A first flight is a test. Every part of Ariane 5 had been tested on the ground, one at a time. Now ESA wanted to know whether all the parts would work together as a rocket. ESA said on the day that there were no guarantees. The only way to be sure of a rocket is to fly it.

But there was another idea hiding inside that one. The guidance units had been used on Ariane 4. They had flown 23 times, and they had worked every time. So people felt sure of them. They thought that what was proved on the old rocket was proved on the new one too.

That was a guess. It was a sensible guess. But it was treated as something already known, and it was not tested.

## What they built

A rocket has to know which way it is pointing. It has no road to follow. In Ariane 5 this was the job of the guidance unit. The guidance unit was a box that could feel itself turning and feel itself being pushed. A small computer inside the box worked out the direction and the speed. It sent them to the rocket's main computer, and the main computer steered. It steered by swinging the nozzles, which are the bells at the bottom of the engines where the fire comes out.

There were two guidance units. One was in charge. The other was a spare. The spare was switched on the whole time, feeling the same movements and doing the same sums, so that it could take over at once. The two boxes were exactly the same. They had the same parts, and they ran the same program. (A program is the list of instructions that a computer follows.)

<figure>
  <img src="/static/img/horizontal-bias/two-units.svg" alt="A diagram. Two boxes on the left, guidance unit 1, on stand-by, and guidance unit 2, active, have the same parts and the same program. Both feed the main computer in the middle, which moves the nozzles of the two boosters and the main engine on the right">
  <figcaption>How the rocket was steered. The main computer listened to guidance unit 2. If that failed, it could turn to guidance unit 1. Drawn for this entry.</figcaption>
</figure>

There was also a rule for what to do in trouble. If a guidance unit found any mistake in its own work, it had to say "I have failed", save some notes about what had happened, and switch itself off. That sounds sensible. If one box breaks, you want it out of the way, because the other box is still good.

**The sum.** Before a launch, a guidance unit has to find out how it is lying. It feels which way is down, and it feels the slow turning of the Earth to find out which way is north. This takes 45 minutes or more, and the rocket has to be standing still. While it does this, the unit keeps checking itself. It asks: do I seem to be sliding sideways? If a box that is standing still seems to be sliding, then something is a little wrong with its measurements. The unit kept a number for this. The number was called the horizontal bias. "Horizontal" means level with the ground, and a "bias" is a lean to one side.

Once the rocket has taken off, of course, it really is moving sideways. The number then means nothing at all.

So why was the unit still working it out? Because of the older rockets. On those, if the countdown was stopped in the last few seconds, it was useful for the unit to have kept checking. Then nobody had to wait another 45 minutes. So the sum was made to run on for 50 seconds. This had helped once, in 1989. Ariane 5 had a different countdown and did not need it. But the program worked well, and people thought it was wiser not to change a program that worked. The sum was left in.

**The space.** A computer keeps each number in a space of a certain size. Think of a form with five small boxes for a number. You can write 32,767 in it, but you cannot write a million. The horizontal bias was kept in a small space. Because of the way computers write numbers, the biggest one that would go into it was 32,767.

The engineers knew that a number might be too big for its space. They found seven numbers in the program where it could happen. They gave four of them a guard, which is a few extra instructions that say what to do if the number is too big. They left three without a guard, because guards take up a computer's time and they had worked out that those three numbers would never get too large. For the horizontal bias they had worked it out wrongly. The horizontal bias was one of the three. As far as anyone could find out later, nobody had checked this against the path that Ariane 5 was going to fly.

**The tests.** The guidance unit was tested hard. It was heated and shaken. But nobody ever put it through a pretend flight of Ariane 5. In 1992 the engineers decided to leave the real units out of the big practice flights on the ground, and to use a computer model of them. They had four reasons. The reasons made sense, the experts said later, but they were not enough. It meant that the first time a real unit met Ariane 5's flight was on the real flight.

## Seventy-two milliseconds

On June 4th 1996 there was too much cloud at first, and the countdown was stopped for a while. Then the cloud thinned. Just before 9:34 in the morning the main engine was lit. Seven and a half seconds later the rocket left the ground.

It flew well. After 12 seconds it began to tilt over, as it was meant to. Inside both guidance units the old sum was still running. It did not know that the rocket had taken off. It felt itself sliding sideways, faster and faster, and it wrote this down as a mistake in its measurements. The number grew.

On Ariane 4 the number had never grown very large, because Ariane 4 does not pick up sideways speed so quickly. On Ariane 5 it grew about five times as fast.

At a little under 37 seconds, the number in the spare unit became too big for its space. The spare unit followed its rule. It said "I have failed", saved its notes and switched itself off.

The main computer did its work in steps of 72 milliseconds. A millisecond is a thousandth of a second, so 72 of them go by in less time than a blink. One step later the other guidance unit did the same thing. Of course it did. It was the same box, with the same program, on the same rocket.

Now something odd happened. The unit had sent out a message about its own trouble. But the main computer was not expecting a message. It was expecting to be told which way the rocket was pointing, and it read the message as if it were that. It looked as if the rocket had swung badly off course. So the main computer steered as hard as it could to put things right.

But nothing had been wrong. The rocket had been flying just where it should. The hard steering turned it at an angle to the rushing air, and the air pulled its boosters away. (The boosters were the two big rockets fixed to its sides.) When that happened the rocket blew itself up, about 4 kilometres above the ground. It was built to do that if its boosters came loose.

If the units had lasted ten seconds longer, the old sum would have finished and switched itself off.

<figure>
  <img src="/static/img/horizontal-bias/fifty-seconds.svg" alt="A time line from three seconds before ignition to 47 seconds after it. The upper bar shows the old sum, called the alignment routine, running until 36.7 seconds, with ten seconds still left to it. The lower bar shows the rocket on the pad and then in the air. Marks show ignition at 0, lift-off at 7.5 seconds, the start of the tilt at 12, both guidance units stopping at 36.7, the nozzles hard over at 37 and the break-up from 39. The routine was due to end at 47">
  <figcaption>The fifty seconds of the old sum, which is called "the alignment routine" here. Drawn for this entry.</figcaption>
</figure>

## What it looked like from inside

In the control room people saw the rocket's track slide away from its line. One man said calmly that they were going to lose this one. Some people swore, and a woman cried. The big hall went silent. Closer to the pad, visitors had to put on gas masks and leave quickly by bus, in case of bad fumes. But the smoke blew out to sea, and nobody was hurt.

Think about what each computer believed. The main computer believed that the rocket had swung off course. The old sum believed that the rocket was still standing on the ground. Each guidance unit believed that it was broken itself and that the other one was fine. All of them were doing what they had been told to do. All of them were wrong about the rocket.

## What happened

The pieces fell into a swamp. Nearly a hundred people searched for them for weeks, with helicopters and with vehicles that can drive through water. The two guidance units were among the first things they looked for, and they found both.

<figure>
  <img src="/static/img/horizontal-bias/recovered-fragment.jpg" alt="A black metal box, scorched and spattered, still bolted to a torn piece of dark panel. Burnt cables stick out at one end. A label in front of it reads: Support strut of the satellite structure">
  <figcaption>A piece of the rocket that was found and put on display. Photograph by the Wikimedia Commons user Deadpan, who released it into the public domain.</figcaption>
</figure>

A team of nine experts from five countries read the notes that the units had saved. Both sets of notes pointed to the same line of the program, the line that put the horizontal bias into its small space. The team's report was ready 45 days after the flight.

They did not say "somebody made a mistake with a number" and stop there. They asked why one number had been able to destroy a rocket. What did the harm in the end, they said, was the rule about switching off. People had been thinking about boxes that break by bad luck. They had not thought about two good boxes that both have the same mistake in them. Either unit could have gone on giving its best guess, and a best guess would have been far better than nothing.

They also said that the fault could have been found on the ground, if somebody had given the unit a pretend Ariane 5 flight. The French space agency added something else. A test of the program had been done that could have found the fault, but it was done with the wrong sort of number.

The report did not blame any person or any company. It made fourteen suggestions. The first was simple: in flight, do not run anything that the flight does not need.

## After

The program was changed. The old sum no longer ran after lift-off. The horizontal bias got its guard. A unit with a problem would now stay on and keep giving its last good answer. Other experts read through about 140,000 lines of the rocket's programs, and they found several more mistakes.

The second Ariane 5 flew in October 1997 and had a different problem, with its engine, but its programs worked. The third flight, in 1998, went well. After that Ariane 5 became a very good rocket. It flew 117 times, and one of the things it carried was the James Webb Space Telescope. The last flight was in 2023.

And the four satellites? They were smashed. But the scientists had built five of each instrument, four to fly and one to keep at home. They put the fifth set into a new satellite and called it Phoenix, after the bird in the old stories that rises again out of the fire. Then three more were built. In the summer of 2000 two Russian rockets carried all four into space. They were meant to work for two years. They worked for twenty-four.

## What it teaches

What does this story teach? A few plain things.

**A copy is not always a spare.** If two boxes are exactly the same, they will make the same mistake at the same time. A spare helps when one box has bad luck. It does not help when both boxes have the same wrong idea.

**"It always worked before" means "it worked there".** The guidance unit had worked 23 times on another rocket. That was true, and it was worth knowing. But the new rocket flew differently, and nobody asked the unit about the new flight.

**When something calls for help, somebody has to know that it is a call for help.** The unit said that it had failed. The main computer thought it was being told which way to steer.

**Sensible choices can add up to a bad one.** It is sensible not to change a program that works. It is sensible to switch off a box that might be broken. Every choice had a reason. But the choices leaned on one another, and together they made a rocket that could switch off both its guides at once.

So the lesson is simple. When you take something that works and use it in a new place, test it in the new place. And if you want a spare to save you, make sure that it cannot fail in just the same way as the thing it is there to replace.
