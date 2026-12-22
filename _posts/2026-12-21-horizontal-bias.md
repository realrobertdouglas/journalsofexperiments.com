---
layout: post
title:  "Horizontal Bias"
subtitle: "The story of Ariane flight 501, 1987 to 2000: the new rocket, the two identical computers that were there to cover for each other, and the sum with no purpose in flight that stopped them both."
date:   2026-12-21 03:00:00 +0000
young: young/horizontal-bias.md
audio: https://audio.journalsofexperiments.com/horizontal-bias.mp3
audio_length: 14810858
audio_duration: "30:51"
audio_young: https://audio.journalsofexperiments.com/horizontal-bias-young.mp3
audio_young_length: 7201941
audio_young_duration: "15:00"
categories: [experiments]
comments: false
---

On the morning of 4 June 1996 Paul Murdin stood on a balcony at the space centre near Kourou, in French Guiana, and listened to a rocket climb that no longer existed.

He was the head of astronomy at the British council that paid for research in the subject, and the launch pad was 8 kilometres away. At 9:34 he had watched the first Ariane 5 come up over the trees on three engines, brighter than he had imagined, and climb through a layer of broken cloud. He had watched it lean over and burst. A television in the room behind him had carried the roar of the launch, and the explosion had cut the roar short. Then it was quiet, except for someone sobbing.

Sound needs more than twenty seconds to cross 8 kilometres, and the noise of the rocket was still on its way. As the pieces drifted down, by Murdin's account, the launch was played over again: "a ghostly invisible rocket", climbing towards an end that everyone there had already seen. It finished in a sharp crack.

The flight had lasted a little over half a minute. The rocket carried two guidance units, so that if one failed the other could take over at once. Both had stopped, about a twentieth of a second apart, and the spare had stopped first. Neither of them was broken. When they were found in the swamp and their memories were read, both memories pointed to the same line of the same program, a line that had no work to do once the rocket had left the ground. It had been handed a number larger than 32,767.

## Who ran it

The rocket belonged to the European Space Agency, ESA, which by 1996 had fourteen member countries. Its council of ministers had approved the rocket's development at The Hague on 9 and 10 November 1987, and the programme started on 1 January 1988. ESA gave the management to the French space agency, CNES, which placed the contracts. One firm, Aérospatiale, was the "industrial architect", which meant that it answered for turning everybody's parts into a rocket. A company called Arianespace would sell the flights once the rocket was proved. The budget had first been set at 35 billion francs, about 7.2 billion dollars.

They were not beginners. Ariane rockets had been flying since 1979, and the one then in service, Ariane 4, had a good name among the companies that needed satellites launched. Ariane 5 was to be its larger replacement. It had first been planned to carry people as well, in a small spaceplane called Hermes. Hermes was dropped, but the rocket kept the standard that had been set for it. It was to succeed 98.5 times in a hundred, against 90 for Ariane 4.

In June 1996 the Director General of ESA was Jean-Marie Luton and the chairman of CNES was Alain Bensoussan.

The passengers on the first flight were four identical satellites called Cluster. They had been proposed to ESA in 1982 and were to study the place, far above the Earth, where the wind of particles from the Sun meets the Earth's magnetic field. One satellite crossing that region can record a change, but it cannot tell whether the field has changed or whether it has only flown into a different part of it. Four satellites in formation can. Nobody chooses to be on the first flight of a new rocket, Murdin wrote. But the flight was paid for out of the rocket's own budget, and without a free launch Cluster would have cost too much to fly at all. The scientists got their ride, and the rocket got a real load.

One more party matters here, the firm that made the guidance units. The board of inquiry that came later called it only "the supplier", and said that it had followed the specification it was given. This entry does the same.

## What they were trying to find out

On the day of the launch ESA described what the flight had been for. The rocket was new throughout. Its parts had been through years of tests on the ground, one by one, and this was the first time that they had flown together. The statement offered no guarantees. What a launcher can do, it said, can be shown only in flight. A second test was planned for a few months later. ESA was paying for both, *Flight International* had reported the year before, and after them the paying customers would come.

So the claim being tested in the open was that parts which had passed their tests one at a time would work together as a rocket.

There was a second claim inside that one, and it was treated as something already known. It was that what had been proved on Ariane 4 did not have to be proved again on Ariane 5.

The guidance unit was where this counted most. It had been developed for both rockets together. The Ariane 4 version was ready first, went into service in 1994, and by May 1996 had flown 23 times without a fault. A briefing that CNES prepared after the accident described the effect of that record. There was a high degree of confidence in the unit, it said, and it was "considered as qualified in flight". And so it was, on a different rocket.

The assumption can be seen in the paperwork, by what is missing. The document that told the supplier what the unit had to do did not contain the path that Ariane 5 was going to fly. This was not one office's oversight. The partners in the project, the board found, had jointly agreed to leave it out.

Two claims went up on 4 June, then. ESA stated the first in public the same day. The second was being tested just as surely, and the statement did not mention it.

## What they built

Ariane 5 had a central stage with a single large engine, the Vulcain, which burned liquid hydrogen and liquid oxygen. On either side stood a booster full of solid fuel, and each booster pushed about five times as hard as the Vulcain. The rocket was steered by swivelling the nozzles of all three.

A rocket has to know at every moment which way it is pointing and how it is moving. In Ariane 5 that was the job of a box called the inertial reference system, which this entry calls the guidance unit. Inside it were laser gyroscopes, which sense turning, and accelerometers, which sense being pushed. A small computer in the same box added these up into a direction and a speed. The unit sent the results along a data line to the rocket's main computer. The main computer compared the direction with the plan and moved the nozzles.

There were two main computers and two guidance units. One guidance unit was active. The other was on what engineers call hot stand-by: it was switched on, it felt the same motion, and it did the same sums, so that the main computer could turn to it at once. The two were identical, in their parts and in their programs.

<figure>
  <img src="/static/img/horizontal-bias/two-units.svg" alt="A diagram. Two boxes on the left, guidance unit 1, on stand-by, and guidance unit 2, active, are both marked as running the same program. Both feed the main computer in the middle, which moves the nozzles of the two boosters and the main engine on the right">
  <figcaption>How the rocket was steered. The main computer listened to the active guidance unit, and could switch to the other one if the active one failed. There was a spare main computer as well, not shown. Drawn for this entry from the description in the Inquiry Board's report.</figcaption>
</figure>

A spare of this kind is a guard against one sort of trouble. Parts fail by chance. A joint cracks, or a chip dies, and the odds that the same thing will happen in both boxes in the same minute are very small. The rule for what a unit should do in difficulty followed from that. If its computer met an error of any kind, it was to announce on the data line that it had failed, save a record of what it had been doing, and shut itself down. A box that has gone wrong should get out of the way, because the other one will be sound.

**The alignment.** Before a guidance unit is any use it has to find out how it is lying. On the launch pad it feels for the pull of gravity, which gives it the vertical, and for the slow turning of the Earth, which gives it north. This is called alignment, and it takes 45 minutes or more. It rests on an assumption, that the unit is standing still at a known place. While it goes on, the program keeps watch on its own accuracy. If a box that is not moving seems to be drifting sideways, then the drift is an error in the instruments, and its size shows how good the alignment is. One of the numbers the program kept for this purpose was called the horizontal bias, or BH.

Once the rocket has left the pad, alignment means nothing. But the engineers of the earlier Ariane rockets had asked for it to go on a little longer. On Ariane 4 the guidance units went over to flight mode nine seconds before ignition, and five seconds before ignition certain things were set going in the rocket that took hours to undo. If the countdown was stopped between those two moments, the rocket would still be standing there, fit to fly. But its units would have given up their alignment, and doing it afresh could cost the day's launch. So a requirement was written, more than ten years before Ariane 5 flew. Alignment was to continue for 50 seconds after the change to flight mode, long enough for the equipment on the ground to take back control.

The board of inquiry found that this feature had been used once, in 1989, on Flight 33. ESA's index to its film of that launch, on 8 August 1989, lists a final countdown in which the arms that feed the rocket its cold fuel failed to open, then an explanation, then a second final countdown and the lift-off. That was probably the occasion, though the board does not say so.

Ariane 5 was prepared for launch in a different way. Its units went over to flight mode only three seconds before ignition, and the requirement did not apply to it. The feature was kept all the same. The reason given was "commonality", keeping the two rockets' units alike, and behind that, the board supposed, was the view that it was not wise to change software which worked well. That is a good rule. So on Ariane 5 the alignment would run on until 47 seconds after ignition, and for about 40 of those seconds the rocket would be in the air.

**The number.** The horizontal bias was worked out as a long and precise kind of number, 64 bits in size, and was then copied into a short one of 16 bits. A whole number of 16 bits, if it is allowed to be positive or negative, cannot be larger than 32,767. If a computer of this kind is told to put a larger one there, it cannot do it, and it reports an error.

The engineers knew that. They went through the program and found seven quantities that might, in principle, turn out not to fit. A check on each would cost computing time, and the unit's computer was not supposed to be loaded beyond 80 per cent of what it could do. Four of the seven were given checks. Three were not, the horizontal bias among them, because further reasoning seemed to show that they were either limited by physics or had a wide margin of safety. For the horizontal bias, the board found, that reasoning was faulty. The project's partners took that decision together, at several levels of contract. The board found no evidence that anyone had used the figures for a flight path in the reasoning. It also found nothing in the program to say why three quantities had been left unguarded. The assumption had been hidden from outside reviewers, it said, "though not deliberately", by the sheer amount of paper.

The lines can still be read. Jean-Jacques Lévy, a computer scientist at INRIA, the French national institute for computing research, gave a talk in 2023 in which he showed a page of the program dated by hand, in blue ink, June 1996. The vertical partner of the horizontal bias comes just before it. If it is more than 32,767, the program stores 32,767. If it is less than minus 32,768, the program stores that. Otherwise it stores the number itself. Next comes the horizontal bias. It is copied straight across, with nothing to catch it.

**The tests.** The guidance unit was tested hard against heat, shaking and the rest, and beyond what was expected of it on Ariane 5. It was never run through Ariane 5's countdown and flight. There was also a centre where complete flights were simulated on the ground, over and over, with much of the real equipment connected. The first plan was to connect the real guidance units there too. In 1992 that was changed, and a software model took their place. Four reasons were given. The units would already have been approved on their own. The false signals needed to make them believe that they were flying could not be made accurate enough. Breakdowns could be imitated only with a model. And the unit worked in steps of one millisecond while the simulator worked in steps of six. The board thought these arguments "technically valid". What they passed over, it said, was that a test of a system is there to test the system.

## Seventy-two milliseconds

The launch could take place from 8:35 in the morning. Seven minutes before ignition the count was stopped, because there was too much cloud to meet the rules on visibility. The cloud thinned, as the forecast had said it would, and the count went on. The Vulcain was lit at one second before 9:34. All the times that follow are counted from that moment. Seven and a half seconds later the boosters were alight and the rocket was off the ground.

It flew well. At 12 seconds it began to roll and to tilt over towards its course. It was a little slow away from the pad, and at 30 seconds it was 100 metres lower than planned, which was within the limits. Both guidance units were giving good readings. In both of them, too, the alignment routine went on with its sums. It still took itself to be standing on the launch pad. It felt itself moving sideways, faster with every second, and by its own rule it put this down as error in its instruments.

On Ariane 4 that had never mattered. An Ariane 4 gathers sideways speed slowly at first, and in the time that the routine was left running the number could not come near its limit. Ariane 5 got away faster and leaned over much further, and its sideways speed built up five times as fast.

At 36.7 seconds, in the unit on stand-by, the horizontal bias became too large for its space. The computer reported an error. It then did what it had been told to do, announced that it had failed, saved its record and shut down. The main computer noted that it no longer had a spare.

The main computer worked in cycles of 72 milliseconds. In the next cycle the active unit did the same thing.

The rocket was then about 3,500 metres up, travelling at seven-tenths of the speed of sound, and it was on course. No part of it had broken.

What the active unit sent after that was not noise. It was a message about itself, a pattern of bits describing a fault, for the use of whoever came to look into it. But it went down the line that carried flight data, and the main computer read it as flight data. Taken for measurements, the message described a rocket that was badly out of position. So the main computer put it right. It swung the nozzles of both boosters as far over as they would go, and then the nozzle of the main engine, to correct, in the board's words, "an attitude deviation that had not occurred".

The nozzles were hard over by 37 seconds. By 39 seconds the rocket was flying at more than 20 degrees to the direction in which it was pointing. The rush of air pulled the boosters away from the central stage. The breaking of the links between them was itself the signal for the rocket to destroy itself, and it did so, about 4,000 metres up and a kilometre from the pad. That system worked exactly as designed.

If the guidance units had lasted another ten seconds, the alignment routine would have come to the end of its time and switched itself off.

<figure>
  <img src="/static/img/horizontal-bias/fifty-seconds.svg" alt="A time line from three seconds before ignition to 47 seconds after it. The upper bar shows the alignment routine running until 36.7 seconds, with ten seconds still left to it. The lower bar shows the rocket on the pad and then in the air. Marks show ignition at 0, lift-off at 7.5 seconds, the start of the tilt at 12, both guidance units stopping at 36.7, the nozzles hard over at 37 and the break-up from 39. The routine was due to end at 47">
  <figcaption>The fifty seconds for which the alignment routine was set to run. Its work was finished before the rocket left the ground. Times are in seconds from the ignition of the main engine. Drawn for this entry from the figures of the Inquiry Board, ESA and CNES.</figcaption>
</figure>

## What it looked like from inside

On the screens in the control room the track of the rocket slid away from the line it should have followed. An official from ESA remarked, in a matter-of-fact voice, that they were going to lose this one. The range safety officer, alone in a glass booth, sent the command to destroy the rocket. The rocket's own system had acted so shortly before that he believed he had done it, and ESA's first announcement said so. That day CNN quoted a spokesman for Arianespace, who confirmed that the rocket had been blown up on purpose by the safety staff and said that he did not know why.

Two French engineers near Murdin swore. The archive notes for that evening's French television news describe the main control hall as silent and dismayed. The launch team was in a bunker under a concrete roof 3 metres thick, and pieces came down within 500 metres of the pad. At 3 kilometres a party of spectators, British scientists among them, put on gas masks and were hurried away in buses. The people on the balcony were brought indoors and the doors were shut, in case the acid fumes from the boosters drifted that way. They did not. The cloud went out to sea. Nobody was hurt.

The machines had an inside view as well, and there are three of them to consider. To the main computer, this was a rocket that had suddenly swung off its course and would not come back, however hard it was steered. To the alignment routine, it was a rocket still on the launch pad, with instruments that were getting worse. To each of the guidance units, it was a fault of its own, to be dealt with by leaving the work to the other. Each of them was following its instructions, and each of them was mistaken about the rocket, which until then had been doing what it was built to do.

For the satellites' scientists it was the end, that morning, of ten years' work or more. Murdin wrote his account the next day. He was sorry for the rocket's engineers, he said, but they would have other chances. He was sorriest for the young people who had been about to begin their careers on the data.

## What happened

The wreckage had fallen over about 12 square kilometres of mangrove swamp and savanna, east of the pad. Nearly a hundred people searched it over several weeks, with helicopters and amphibious vehicles: engineers, firemen, guards and soldiers of the Foreign Legion. The guidance units were among the first things they looked for, and one unit mattered more than the other. The rocket's radio link had room for the fault record of only one unit, whichever failed first. The record of the active unit, the one that had misled the main computer, existed only inside the unit, somewhere in the swamp.

<figure>
  <img src="/static/img/horizontal-bias/recovered-fragment.jpg" alt="A black metal box, scorched and spattered, still bolted to a torn piece of dark honeycomb panel. Burnt cables stick out at one end. A label in front of it reads: Support strut of the satellite structure">
  <figcaption>A piece recovered from flight 501 and put on display: a support strut of the satellite structure, by its label. Photograph by the Wikimedia Commons user Deadpan, who released it into the public domain.</figcaption>
</figure>

They found both. By 14 June ESA could say that much of the rocket's electronic equipment had been recovered, and that it pointed to a malfunction of the guidance units. A board of inquiry had started work the day before. It had nine members, from France, Germany, Italy, Sweden and the United Kingdom, and its chairman was Jacques-Louis Lions, of the French Academy of Sciences.

One of the nine was Colin O'Halloran, from a British government research agency. He recalled in 2020 that when he suggested on the first morning that the cause might lie in the software, eyebrows were raised, as if somebody had told him something beforehand. He and a colleague went to the firm that had written the program, had it printed out, and read it.

The two memories agreed in everything except the cycle in which each unit had stopped. They led to line 450 of the program, which was the line that copied the horizontal bias. When the unit's software was run again on a computer, with the real path of flight 501 fed into it, it failed again in the same way. The board's report was dated 19 July, 45 days after the flight, and it said that the chain of events was established "beyond reasonable doubt".

The report did not stop at the line. A number too large for its space, it said, had not lost the rocket by itself. What lost it was the rule that an error must stop the computer. The rule came from a habit, which the board found throughout the programme, of thinking about failure as something that happens to equipment by chance. In this case it had switched off two units that were "still healthy". Either of them could have gone on giving its best estimate of where the rocket was pointing. The board thought that the general view should be turned round. Software had been taken as correct until it was shown to be faulty. It ought to be taken as faulty until the best methods available had shown it to be correct.

Then there were the tests. If the unit had been fed with signals imitating Ariane 5's flight, on a turntable at the supplier's or in the acceptance tests, the fault would have been exposed. If the real unit had been connected in the simulation centre, it could have been detected. The briefing by CNES adds something that is not in the board's public report. A test on the software alone could have found the error too, and a test of that kind had been carried out. It was done "with an unsuitable choice of parameter".

The board made fourteen recommendations. The first was to switch off the alignment at lift-off, and to let no software run in flight unless the flight needed it. The third was that no sensor should be allowed to stop sending its best data. The ninth asked for reviewers from outside the project, who would weigh the substance of an argument and not merely check that a check had been made. The tenth was to put the flight path into the specification. The report blamed no firm and no person.

Not everyone agreed about what had gone wrong. In December 1996 Gérard Le Lann, also of INRIA, published an answer. The board had put the failure down to errors in software. Le Lann argued that the software had done correctly what it was asked. The space for the number was too small because nobody had told its designers how large the number could become on Ariane 5, and finding that out was the business of the people who designed the system as a whole. It was wrong, he thought, to blame the programmers. Flight 501 could be looked at as the rest of an unfinished test, carried out at great cost.

A smaller disagreement cannot be settled from the sources read for this entry. O'Halloran remembered, 24 years later, that the program had once had a guard against this error, and that it was taken out to save the processor's time. The board's report, of which he was one of the authors, describes things the other way about: first an analysis, and then guards added to four quantities out of seven. This entry has followed the report.

## After

The accident was expected to add about 288 million ECU to the cost of the programme. (The ECU was the unit of account that came before the euro.) On 11 September 1996 Luton and Bensoussan presented a plan that took up every one of the board's recommendations. Aérospatiale became the "software architect" too, and answered from then on for all the programs on board, including those inside equipment that arrived as a finished box. Until then, two authors from ESA's Ariane department wrote, a box of that sort had been treated as a single piece of hardware, and the program inside it had not been studied in the same detail.

The alignment routine no longer ran in flight. A guidance unit that met an error would hold its last good values and stay switched on. The line that copied the horizontal bias was given the same check as its vertical partner, and Lévy's talk shows that page as well, printed out in February 1997. The electronics of a real guidance unit were connected in the simulation centre.

A team from INRIA was brought in to go through the programs on board, about 140,000 lines. One of them, Alain Deutsch, had written a tool that could work out from the text of a program, without running it, what values a number in it might take. They found several more faults.

Flight 502 went up on 30 October 1997. The jet from the main engine set the rocket rolling, the engine shut down too early, and ESA counts the flight as a partial failure. But the programs had done their work. One of Lévy's slides preserves a verdict on them, "Le logiciel a marché à 120%": the software worked at 120 per cent. Flight 503, on 21 October 1998, succeeded. The rocket went into commercial service in December 1999, and went on to launch the comet probe Rosetta and the James Webb Space Telescope. Its last flight, on 5 July 2023, was its 117th.

<figure>
  <img src="/static/img/horizontal-bias/cluster-fm2.jpg" alt="A drum-shaped satellite on a stand in a clean white hall, its sides open, showing foil-wrapped tanks, black panels and wiring. A card on it reads FM2">
  <figcaption>One of the first four Cluster satellites, flight model 2, being tested in 1995. Photograph by the Wikimedia Commons user Phrood, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption>
</figure>

Most of the four Cluster satellites came out of the swamp in pieces, and none of the pieces could fly again. The day after the explosion ESA's director of science met the leaders of the instrument teams and promised to support them in recovering what had been lost. Every instrument had been built five times, four to fly and one in reserve. The reserve set was put into a fifth body, and the result was named Phoenix. ESA's science committee approved three more to go with it on 3 April 1997.

The new satellites did not go up on an Ariane. Two Soyuz rockets took them from Baikonur, two at a time, on 16 July and 9 August 2000. The mission was planned to last two years and it lasted twenty-four. The last of the four burned up over the Pacific on 1 September 2026. What had held the project together in the months of doubt, two of the ESA staff who worked on it wrote, was the work on Phoenix, which was built around the fifth set of instruments. That set was a spare in the full sense of the word. It had been somewhere else at the time.

## What it taught

**Two of the same can be one.** A spare is a protection against what may happen to one box and not to the other. A worn part is a thing of that kind. A mistaken assumption is not. It is in both boxes from the start, and both will come to it together. The programme had prepared for bad luck, and only for bad luck. The board wrote of "the bias towards the mitigation of random failure", and so used the same word as the name of the number that had overflowed.

**A good record is a record of conditions.** Twenty-three flights had shown that the unit worked on the path that Ariane 4 flew. Its limit was there all that time, and nothing on the outside of the box said so. The record went with the unit to the new rocket, and the conditions stayed behind. In [*Malfunction Fifty-Four*](/experiments/2026/12/21/malfunction-fifty-four.html) a program with years of use behind it was moved into a machine that no longer had the locks which had been making up for its mistakes.

**An alarm is of use only to someone who knows that it is one.** The guidance unit did notice that something was wrong, and said so at once. Nobody had arranged for the listener to know the difference between "I have failed" and "you are falling over".

The complication is that so few of the decisions were foolish. It is wise to leave working software alone. It is wise not to overload a computer, and to switch off a box that is in doubt when there is another beside it. The four reasons for keeping the real unit out of the simulator were technically valid, the board said, though it thought that they missed the point. But each of these decisions leaned on another. The unit could be left out because it would be approved on its own. The tests that approved it did not include the path of Ariane 5, and neither did the specification. And by the day of the launch there were 23 good flights behind it, on a different rocket. Nor was there only one repair. To remove the useless routine would have saved flight 501, and would have left in place the rule that switched off healthy computers, waiting for some other number.

ESA had said that a launcher could be proved only in flight. For much of the rocket that was so. This fault could have been found on a bench, by anyone who asked a box that had been right 23 times what it would do on a path it had never flown. The routine itself was asking a question, the only one it was built to ask, which was whether it was standing still. For nearly thirty seconds, from the moment the rocket left the ground, it returned the correct answer, more and more strongly, and wrote it down as an error, until the answer was too large for the space that had been left for it.

## Sources

- Inquiry Board (chairman J. L. Lions), [*Ariane 5, Flight 501 Failure*](https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf), Paris, 19 July 1996, 18 pages. The chain of events, the seven quantities, the test decisions, the findings and the recommendations. This is ESA's scan of the original. A [text version](http://csapp.cs.cmu.edu/2e/docs/ariane5rep.html) is kept at Carnegie Mellon University.
- CNES, Directorate of Launchers, [*Flight A501: Immediate Post-Accident Analysis*](https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf), 1996. Briefing slides, bound behind the report in the same file and scanned sideways. The 23 earlier flights of the guidance unit, the software test with an unsuitable value, and the times of the tilt, the two shutdowns and the nozzles.
- ESA, [press release 19-1996](https://www.esa.int/media-advisories/news-media/media/media-advisories/n-19-1996-the-first-ariane-5-flight-did-not-result-in-validation-of-europe-s-new-launcher), 4 June 1996, and [press release 20-1996](https://www.esa.int/media-advisories/news-media/media/media-advisories/n-20-1996-flight-501-failure-first-information), 6 June 1996. What the flight was meant to show, and the first account of its timing, height and speed.
- ESA and CNES, press releases [22-1996](https://www.esa.int/media-advisories/news-media/media/media-advisories/n-22-1996-flight-501-failure-vehicle-equipment-bay-recovered), 14 June 1996, [33-1996](https://www.esa.int/media-advisories/news-media/media/media-advisories/n-33-1996-ariane-501-presentation-of-inquiry-board-report), 23 July 1996, and [41-1996](https://www.esa.int/media-advisories/news-media/media/media-advisories/n-41-1996-qualification-of-ariane-5-plan-of-action-for-a-resumption-of-flights), 11 September 1996. The recovery of the equipment bay, the publication of the report, and the plan of action with its cost.
- ESA, [press release 14-1998](https://web.archive.org/web/2016/https://sma.nasa.gov/LaunchVehicle/assets/esa-press-release-number-14-1998.pdf), 8 April 1998, in a copy once kept by NASA. What went wrong on flight 502.
- Paul Murdin, ["The fiery death of Ariane 5"](https://britastro.org/journal_old/archive/ariane.htm), *Journal of the British Astronomical Association* 106, 1996, pages 179 to 181. The eyewitness account of the launch, written the next day, and the reasons why Cluster was on the first flight.
- J. de Dalmau and J. Gigou, ["Ariane-5: Learning from Flight 501 and Preparing for 502"](https://web.archive.org/web/2016/http://www.esa.int/esapub/bulletin/bullet89/dalma89.htm), *ESA Bulletin* 89, February 1997. The rocket's performance before the failure, the search of the swamp, and the changes to the guidance unit.
- Jean-Jacques Lévy, ["Petit bogue, Grand boum!"](http://pauillac.inria.fr/~levy/talks/23patrimoine/bogue.pdf), slides of a talk at INRIA, 15 September 2023, in French. The page of the program before and after the correction, the analysis of the units' memories, and INRIA's work for flight 502.
- Gérard Le Lann, [*The Ariane 5 Flight 501 Failure: A Case Study in System Engineering for Computing Systems*](https://inria.hal.science/inria-00073613), INRIA research report 3079, December 1996. The argument that the fault lay in the design of the system and not in the software.
- Sooraj Shah, ["The Ariane 5 Failure: How a Huge Disaster Paved the Way for Better Coding"](https://www.welcometothejungle.com/en/articles/btc-ariane-5-bug-software), Welcome to the Jungle, 18 February 2020. Colin O'Halloran's memories of the board's work.
- Julian Moxon, "Count-down to success", [*Flight International*](https://www.flightglobal.com/space/1995/06/count-down-to-success/), 14 June 1995. The budget, the parts played by CNES and Aérospatiale, the thrust of the engines, the reliability asked for, and who paid for the first two flights.
- CNN, ["Unmanned European rocket explodes on first flight"](https://web.archive.org/web/20000410205212/http://www.cnn.com/WORLD/9606/04/rocket.explode/index.html), 4 June 1996. The first day's report that the rocket had been destroyed on purpose.
- Institut national de l'audiovisuel, [archive notes for the evening news on France 2](https://www.ina.fr/ina-eclaire-actu/video/cab96023317/explosion-au-lancement-d-ariane-5), 4 June 1996, in French. The silence in the control hall.
- ESA, [video index, "Hipparcos Launch"](https://www.esa.int/ESA_Multimedia/Videos/1997/05/Hipparcos_Launch). The two final countdowns of Flight 33 on 8 August 1989.
- J. Credland and R. Schmidt, ["The Resurrection of the Cluster Scientific Mission"](https://web.archive.org/web/2016/http://www.esa.int/esapub/bulletin/bullet91/b91cred.htm), *ESA Bulletin* 91, August 1997, and Max Planck Institute for Solar System Research, ["The Aborted Launch of Cluster I"](https://www.mps.mpg.de/8573781/the-aborted-launch-of-cluster-i). The loss of the satellites, the spare instruments, Phoenix, and the decision to try again.
- ESA, history and mission pages: [the ministers' meeting at The Hague, 1987](https://www.esa.int/articles/about-us/who-we-are/governance/law/ministerial-council-the-hague-1987), [the story behind the first hundred launches of Ariane 5](https://www.esa.int/articles/about-us/who-we-are/history/ariane-5-the-story-behind-the-100-launches), 2018, [its last flight](https://www.esa.int/articles/about-us/directorates/space-transportation/ariane-5-bows-out-in-style-dual-payloads-perfect-delivery), 2023, and [Cluster](https://www.esa.int/missions/about-us/directorates/science/cluster). The later flights, and the end of the second Cluster mission.
