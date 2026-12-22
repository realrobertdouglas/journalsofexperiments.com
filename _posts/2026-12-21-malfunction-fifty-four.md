---
layout: post
title:  "Malfunction Fifty-Four"
subtitle: "The story of the Therac-25, 1985 to 1987: the radiation machine whose makers left out some of the old interlocks and trusted the program, the six people it overdosed, and the fault that showed itself only to someone who typed quickly."
date:   2026-12-21 16:00:00 +0000
young: young/malfunction-fifty-four.md
audio: https://audio.journalsofexperiments.com/malfunction-fifty-four.mp3
audio_length: 17793976
audio_duration: "37:04"
audio_young: https://audio.journalsofexperiments.com/malfunction-fifty-four-young.mp3
audio_young_length: 7187555
audio_young_duration: "14:58"
categories: [experiments]
comments: false
---

On Friday, March 21, 1986, at the East Texas Cancer Center in Tyler, Texas, an operator closed the door of a treatment room and sat down at a computer terminal outside it. Her patient was lying face down on a table on the other side of the wall. He had had a tumour removed from his back, and this was his ninth visit. The prescription was 180 rads of electrons, just to the left of the spine.

She typed it in as fast as she typed everything. Then she saw that she had put an "x" where she wanted an "e". The machine could treat with X-rays or with electrons, most patients had X-rays, and her fingers were used to the letter. She pressed the key with the upward arrow until the cursor reached the line, changed the letter, and pressed Return several times to come back down past the entries that were already right. The screen confirmed each one. At the bottom it said BEAM READY. She pressed B.

After a moment the machine stopped itself. The screen said MALFUNCTION 54. It said that the treatment was paused, which was the lesser of the two ways the machine could stop. And it gave the dose. She had asked for 202 units, and the machine reported that it had delivered 6.

It stopped like this often. A pause after a small dose meant that the patient was still owed the rest. She pressed P, for proceed. The machine ran, stopped, and showed the same message and the same small number.

<figure>
  <img src="/static/img/malfunction-fifty-four/vt100-terminal.jpg" alt="A cream-coloured computer terminal with a small dark screen and a black keyboard. Four arrow keys stand in a row at the top of the keyboard, the upward arrow first">
  <figcaption>A DEC VT100, the model of terminal from which the Therac-25 was operated. The key with the upward arrow is the first of the four at the top of the keyboard. This one is not from a Therac-25. It is in a museum and is showing a list of files. Photograph by Jason Scott, 2013, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.</figcaption>
</figure>

The man on the table had received, by estimates made later, between 16,500 and 25,000 rads, in less than a second, on a patch of his back about a centimetre across. It was the fourth accident of its kind in ten months. Nobody in the building knew that there had been any others. They would ask, and by their physicist's account they would be told that the company knew of none.

## Who ran it

The machine was called the Therac-25. It was made by the medical division of Atomic Energy of Canada Limited, known as AECL, a company owned by the Canadian government whose main business was nuclear reactors. In the early 1970s AECL had gone into partnership with a French firm, CGR, to build linear accelerators, the machines that fire a beam of fast electrons at a tumour or turn it into X-rays first. The Therac-6 came out of that partnership, and then the larger Therac-20. Both were older French machines with a small computer added. In 1981 the agreement was not renewed. The Therac-25 was AECL's own.

Its program was written by one person, over several years. The programmer left the company in 1986, and when lawyers questioned AECL's employees under oath, none of them could say what training or experience that person had had.

Eleven of the machines were installed, five in the United States and six in Canada, at about a million dollars each. The people who ran them were of two kinds. The operators set up the patient, typed the prescription and pressed the key. The medical physicists checked the machine and answered for the dose. Three physicists come into this story: Tim Still at Marietta in Georgia, Fritz Hager at Tyler, and Frank Borger at Chicago, who did not have a Therac-25 at all.

Two government offices watched over it, the Food and Drug Administration in the United States and the Radiation Protection Bureau in Canada. The FDA had not been asked to approve the machine. The rules let a maker sell a new accelerator after giving notice that it was much like one already on the market.

Most of what is known comes from two people who came afterwards. Nancy Leveson, a computer scientist, and Clark Turner, a lawyer studying computer science, collected the letters, the government memoranda and the sworn testimony, and published an account in 1993. Leveson had also been an expert witness in two of the lawsuits. The accidents, Leveson writes, were never officially investigated. When this entry quotes a letter or a deposition, it is, unless it says otherwise, from their copy of it.

## What they were trying to find out

Nobody at AECL would have called the Therac-25 an experiment. But it put a proposition to the test, on patients, and the proposition can be stated.

In the Therac-20, the computer was a convenience. Underneath it was a machine that could be run without it, with its own switches, fuses and mechanical locks, and if the parts were in the wrong position those devices kept the beam from coming on whatever the computer said. AECL designed the Therac-25 around the computer from the start. The computer already knew where every part was. It could do the checking itself. So the company decided not to duplicate all of the old devices.

That was two claims in one. The first was that the program could be trusted to do alone what the locks and fuses had done beside it. The second was that if anything did go wrong, the machine would know, and say so, and stop.

There was evidence for the first. The program had grown out of the one written for the Therac-6, begun in 1972, and it had years of use behind it. Asked later how the Therac-25's software had been tested, AECL's quality assurance manager told a meeting of its users that it had been tested for 2,700 hours. The users pressed him, and he explained that he meant 2,700 hours of use.

In March 1983 AECL made a formal safety analysis, working backwards from each possible disaster to its causes and giving the causes numbers. The numbers for the computer were very small. The chance that it would select the wrong energy was put at one in a hundred billion, and the chance that it would select the wrong mode at four in a billion. No reasons were given for either figure. The analysis explained its assumptions, though. A program does not wear out, it said, so the computer could go wrong only if its hardware failed or some stray disturbance upset it. As for mistakes already in the program, they had been reduced by testing, and one sentence dealt with those that were left: "Any residual software errors are not included in the analysis."

## What they built

A linear accelerator that offers two kinds of treatment has one danger built into it. For electron treatment the beam goes straight to the patient, thin and weak, and magnets sweep it back and forth to spread it over the area to be treated. For X-ray treatment the beam is fired into a metal target, and the X-rays that come out pass through a heavy cone that evens them out. The target and the cone waste most of what goes in, so the electron beam behind them has to be about a hundred times stronger. A beam of that strength must never reach a patient without the metal in the way.

In the Therac-25 the parts for both treatments were mounted on one turntable, which had three positions. One put the sweeping magnets under the beam. One put the target and the cone there. The third put a mirror there, with a lamp, so that the operator could see on the patient's skin where the beam would fall. In that position there was not supposed to be a beam. Three small switches told the computer where the turntable was, and the computer decided whether the beam could come on.

Each of the two treatment positions carried its own pair of ion chambers, thin instruments that the beam passed through on its way to the patient and that counted the dose. They were built to count a therapeutic beam. In a much stronger one they saturate: they reach the most that they can measure, and what they report is far too low.

The program ran on a DEC PDP-11/23 with 32K of memory. It did several jobs at once, taking turns ten times a second. One job watched the keyboard. Another set the magnets and the strength of the beam. Another moved the turntable. They kept in step by leaving each other notes, in the form of a few shared numbers in the memory, and nothing in the design made sure that a note was read before it was changed.

Two things about the console matter. Before the first machine was delivered, operators had complained that it took too long to type in, at the terminal, the settings they had already made by hand in the treatment room. AECL obliged them. A press of the Return key would copy the setting across, and a run of quick presses would finish the page. The other thing was how the machine reported trouble. A serious fault suspended the treatment and the whole machine had to be reset. A lesser one only paused it, and the operator could go on by pressing P, up to five times. Some of the messages were only the word MALFUNCTION and a number between 1 and 64. An FDA reviewer who looked for the numbers in the operator's manual reported that it "does not explain nor even address the malfunction codes."

## Five orders of magnitude

The first accident was at the Kennestone Regional Oncology Center in Marietta, Georgia, on June 3, 1985. The Therac-25 had been there for about six months. A woman of sixty-one, who had had a breast tumour removed, was being given electrons near the collarbone. When the beam came on she felt a great heat. "You burned me," she told the technician. The technician said that that was not possible.

There was no mark on her at first. Tim Still, the hospital's physicist, telephoned AECL and asked whether the machine could give electrons without the magnets sweeping them. Three days later the engineers called back and said that it could not. About two weeks after the treatment Still saw a red patch on the woman's back that matched the one in front, as if something had gone through her. He came to believe that she had received 15,000 to 20,000 rads, where a usual treatment is about 200. She lost the breast and the use of the arm. The machine had been set not to print a record of its treatments, so there was no record of hers.

She sued in the autumn. AECL told the FDA the following year that it had not heard of the accident until the lawsuit reached it in March 1986, "although some rather odd questions had been posed by Tim Still." Hager and an FDA memorandum both put the notice of the suit earlier, in November 1985. The other hospitals were not told. Still later told a journalist, Barbara Wade Rose, that when he raised it with colleagues and a professional body he had a telephone call from AECL. "I got told that this kind of talk was libel unless I had proof," he said. The account is his alone. AECL gave Rose no interviews, and sent a statement instead, which comes near the end of this entry.

The second was at the Ontario Cancer Foundation's clinic in Hamilton, on July 26, 1985. The machine stopped after five seconds with a message, H-TILT, and a display that said NO DOSE. The operator pressed P. It stopped again, with no dose. The operator pressed P four times in all, and after the fifth stop the machine shut itself down and a technician was sent for, who found nothing wrong. Six more patients were treated that day. The woman on the table, who was forty, had felt what was described as an "electric tingling shock" in her hip. She was in hospital four days later. She died in November of the cancer she was being treated for, and the examination afterwards noted that, had she lived, the overdose would have made a new hip necessary. An AECL technician put her dose at between 13,000 and 17,000 rads.

This time AECL investigated. It could not make the fault happen again. Its engineers suspected one of the three small switches that reported the turntable's position, and by deliberately wiring in that failure they showed that it could mislead the computer. So they redesigned the switches, and the program that read them, and claimed, in its report and its letters to the hospitals, that the new arrangement was "an improvement over the old system by at least 5 orders of magnitude." That means a hundred thousand times safer. In its report to the FDA the company was more careful. It wrote that it "cannot be firm on the exact cause of the accident but can only suspect."

Others had looked at the same machine and asked for something different. The Hamilton clinic's own consultant said in September that the position of the turntable ought to be checked by some device independent of the computer, and named one, a potentiometer, which is a simple electrical sensor. The Radiation Protection Bureau asked for it in November. It asked too that the machine shut down when the dose rate was wrong, instead of pausing and offering the operator the P key. The clinic's lawyer asked again in January. AECL made its change to the switches and reduced the number of times P would work from five to three. It did not fit the independent device. The Hamilton clinic fitted its own.

The third was at the Yakima Valley Memorial Hospital in Washington State, in December 1985, on a machine that had been given the new switches three months before. After one of her treatments a woman developed a red mark on her right hip in parallel stripes. It was not thought abnormal at first, and the treatments went on until January 6. The staff considered everything they could think of. The machine used a slotted tray to hold its shielding blocks, and slots could make stripes, but by then the trays had been thrown away. They learned that she slept on a heating pad, and they X-rayed the heating pad to see whether its wires matched. They did not. On January 31, 1986, they wrote to AECL.

The answer is dated February 24. It gave two pages of technical reasons, and its conclusion was that the damage could not have been produced "by any malfunction of the Therac-25 or by any operator error." It also said that there had apparently been no similar damage to any other patient. This was seven months after Hamilton. The hospital recorded the injury as "cause unknown." Its physicist explained afterwards why they had stopped looking. They had been sent the letter about the new switches. Five orders of magnitude, the report works out, is ten million percent, and so "we did not believe that there could have been any accelerator malfunction."

So by the end of that February there had been three accidents in three hospitals. Each had asked the maker, and two of them had been told that what they described could not happen.

## What it looked like from inside

From the operator's chair, a warning was an ordinary event. A therapist at one clinic counted an average of forty interruptions on some days for a low dose rate alone. Hager remembered five to ten malfunction messages a day at Tyler, for about sixty patients, most of them false alarms brought on by electrical noise. "It was not out of the ordinary for something to stop the machine," the Tyler operator testified. She had been taught that there were "so many safety mechanisms" that she took it to be virtually impossible to give a patient too much.

She could not see her patient, either. There was a camera in the treatment room and an intercom. On March 21 the video was unplugged and the intercom was broken.

On the other side of the wall the man felt a thump and a heat on his back, like an electric shock or hot coffee, and heard the machine buzz. He had had eight treatments and knew that this was not one. He began to get up to find someone. That was when the operator, looking at the number 6, pressed P. The second shot caught him as he was rising, and he felt it in his arm. He got to the door and beat on it with his hand until she opened it.

A doctor saw a reddened patch and suspected an electric shock. The man was sent home and told to come back if it got worse. A sheet fixed to the side of the machine gave the meaning of Malfunction 54 as "dose input 2", and nothing in the hospital's manuals explained that. An AECL technician explained it later, in testimony. It meant that the dose had been either too high or too low.

The machine was used for the rest of the day.

AECL sent two engineers, who ran it for a day and could not produce a Malfunction 54. The one from the head office is reported to have said that the machine was not able to give an overdose. Hager asked whether there had been any other reports of patients overexposed. By his account the answer was that AECL knew of none. The engineers suggested an electrical fault. An independent firm looked for one, and reported that the machine did not seem capable of giving anyone a shock. With both explanations gone and nothing else to test, the centre put the machine back into service on April 7.

It ran for four days. On Friday, April 11, the same operator was treating another man, for a skin cancer on the side of his face. She typed the prescription, saw the same slip in the same place, pressed the upward arrow, changed the letter and came back down. BEAM READY. She pressed B. The intercom had been mended. Through it she heard a loud noise from the machine and then the patient. The screen said MALFUNCTION 54.

She went in. He was pulling off the tape that held his head still, and he said there was fire on the side of his face. When Hager came the man told him that he had seen a flash of light and heard a sizzling, like eggs frying. "What happened to me," he asked, "what happened to me?" He died on May 1.

## Eight seconds

Hager took the machine out of service that day. This time he did not wait for an engineer. He had never met the first patient, he said many years later, but he had been in the room when the second one got off the table.

He had one instrument that had hardly been used the first time, which was the operator. She remembered exactly what she had typed. That evening, after the clinic had closed, they sat at the console with nobody in the treatment room and typed it again. They entered a prescription for X-rays, went to the bottom, went back up, changed it to electrons, came down, and pressed B. The machine behaved. They did it again and again. It took them some hours to find what was missing, and it was speed. Someone making the correction slowly, as a person does when testing a machine, saw nothing wrong. Someone who had done it hundreds of times got Malfunction 54. Hager had to practise before he was quick enough to do it himself.

Then he measured what the machine was putting out. His ion chamber gave him about 804 rads, and he realised that it had saturated. He rearranged it to read higher, and it said that the dose was somewhere above 4,000.

AECL's engineer telephoned the next day to say that he had tried it and it did not work. Hager told him to type faster. Then it worked. Two days after the accident AECL said that it had measured the dose at the centre of the beam, and that it was 25,000 rads.

What lay behind it, as AECL later described it to the FDA, was this. When the cursor reached the bottom of the page, the program took it that the prescription was finished, and began to set up the beam. Setting the magnets took about eight seconds. During that time the program was supposed to keep checking whether the operator had gone back to change something, but because of a slip in the way it was written it checked only at the very beginning. If she went back up, changed the letter and was down again before the eight seconds were over, the part of the program that set the beam never knew. The screen knew. It showed an "e". The part that moved the turntable knew, because it read the change separately, and it swung the metal target out of the way. The beam was still set for X-rays, about a hundred times too strong for what was now in front of it.

So the page the operator looked at was correct in every line, and it did not describe the machine. A careful, unhurried test would never have shown it. The machine had to be tested the way it was used.

The number on the screen was explained too. The dose had not been 6. The ion chambers had been flooded, and the 6 was the most that they could make of it. The frying sound that the patients heard, an AECL engineer explained, was the chambers saturating. The instrument that was there to report an overdose had been reporting one, as a noise in a closed room.

Hager wrote out the procedure so that anyone with a Therac-25 could follow it. It goes key by key through the prescription, the arrow, the change and the return, and says what the screen will show. Its last sentence begins: "You have just delivered a dose of approximately 25,000 rads."

He did not leave it to AECL to pass on. He telephoned the physicists at the other hospitals himself, told them what to type, and asked them to try it. "They were calling me from everywhere saying that they also got the same effect," he told a group of teachers and students in an interview published in 2024. When Still tried it in Marietta, Hager told a Tyler television station, he rang back and said that this was what had happened to their patient.

Some weeks later a physicist from Houston, Robert Shalek, came to Tyler to measure the dose properly, with a tank of water where a patient would be and the lawyers of both sides looking on. They made the machine do it once more. Hager has since given the dose as 15,000 rads and as 25,000. Those watching the television monitor in the control room saw it go white. "When we did the second exposure," Hager told the television station, "the monitor just went off like a flashbulb." The next day he set up a camera and photographed the flash. It was the light that very fast particles give off in water. The second patient had reported a flash of light.

## The fuses in Chicago

One question was left, and it was answered by a man whose own machine had never hurt anybody.

The Therac-20, the older machine with the locks and fuses, had some of the same program in it. After Tyler, Frank Borger, the physicist at the University of Chicago's Joint Center for Radiation Therapy, wondered whether it had the same fault. At first he could not make anything happen. Two months later he saw the connection. His centre ran a school for radiation therapists. Whenever a new class arrived and began to practise, the machine blew its fuses and tripped its breakers, as often as three times a week. Then the class settled down, and it stopped for months. It had been doing this ever since the school had owned the machine.

Beginners make a great many mistakes, and correct them in ways nobody has thought of. Borger went through what they typed and found that certain corrections went with the blown fuses. It was the same fault. On the Therac-20, the beam was set too strong in the same way, and a circuit that had nothing to do with the computer saw that it was not being swept and stopped it from coming on. The cost was a fuse.

So the proposition that AECL had tested on patients had been under test in Chicago for as long as the school had owned its machine, which AECL had also helped to build, and which still had its safety devices. The result had been coming in, as often as three times a week, as a blown fuse. The good record of the older machines was part of the reason for trusting the program. Some of that record had been earned by the parts that the new machine left out.

## What happened

On April 15, 1986, AECL reported the Tyler accidents to the FDA and wrote to every hospital that had the machine. The letter said that the key with the upward arrow must no longer be used. Its cap was to be taken off, and the contacts under it fixed open "with electrical tape or other insulating material." The letter did not say why.

The key had been in question before. AECL's quality control manager testified that a problem with moving the cursor up had been found early in 1985, at Marietta and one other clinic, in the mode used for servicing the machine, and again that summer. Both times the company thought that it had been fixed. Whether it had anything to do with the accidents is not known.

The FDA answered on May 2. It declared the machine defective and told AECL to write to its customers again. The first letter, it said, "does not describe the defect nor the hazards associated with it," and "the tone is not commensurate with the urgency for doing so."

The physicists formed a users' group and met for the first time that August, in Lexington, Kentucky, at the yearly conference of their profession. By the minutes, everyone present complained that they had not been told things. AECL's representative answered that the company did not wish to spread rumours and had no policy of keeping things quiet. In the group's newsletter that autumn Still asked whether the machine's safety relied too much on the program.

AECL sent the FDA a plan of correction in June. It already had in it a new circuit that would shut off the beam, without the help of the program, after a single pulse that was too strong. The FDA agreed with the direction of the plan and asked to see how the changes to the program would be tested. In September the company answered that "no single test plan and report exists for the software," because the two had been tested separately and together over many years. The plan went back and forth through the autumn. By the end of December the plan had been revised twice, and it now promised that the messages would be put into words. Nothing had yet been installed. The machines were still treating patients, with tape under one key.

On Saturday, January 17, 1987, a man was being treated at Yakima, where the woman with the striped burn had been treated a year earlier. The operator had taken two small X-ray pictures to check the position, 7 rads in all, and had gone into the room and turned the turntable to the mirror to look at the light on the patient's skin. Then he gave the command that should have swung the target back into place. The console said BEAM READY. He pressed B. The machine ran for five or six seconds and paused, and showed no dose. He pressed P, and it paused again. Over the intercom he heard the patient speak. When he went in, the man said that his chest was burning. He had been prescribed 86 rads. The screen still said 7.

Within four days there were stripes. This time a film had been left under the patient by mistake. The hospital's physicist put a fresh film in the beam with the turntable at the mirror, ran it, and got a picture that looked the same. AECL's engineers could not find anything wrong with the machine for a week. Then they looked at the program and found a second fault, which had no connection with the first.

While the machine was being set up, the program went round a loop several hundred times, and on each pass it added one to a number that told it whether to check the turntable. Any number but zero meant that the check must be made. But the number was kept in a space that could hold nothing larger than 255. On every 256th pass it rolled over to zero, like the mileage counter of an old car, and for that one pass the program believed that the turntable was where it should be. The operator had given his command on that pass. The beam came on at full strength against the mirror, where there was no target, no sweeping magnet and no ion chamber. AECL reckoned that each of the two exposures was between 4,000 and 5,000 rads. The man already had a cancer that would have killed him. He died in April, of complications from the overdose.

AECL described the repair as simple. The number would be set to a fixed value each time instead of being added to. Ed Miller of the FDA thought that this was probably what had happened at Hamilton in July 1985, when a switch had been blamed. It has never been proved.

## After

On February 3, 1987, AECL told its customers what it would do: correct both faults, and add the circuit that shut off the beam, a lock on the turntable, and the potentiometer. On February 10 the FDA told the company that until an approved plan had been carried out the machines should not be used for routine treatment. The Canadian government did the same. A week later the head of the FDA division concerned set out the difficulty in a memorandum: "It is impossible for CDRH to find all potential failure modes and conditions of the software." CDRH was the part of the FDA that dealt with such machines. The plan, the memorandum said, could reasonably be expected to mend the fault found at Tyler. The repair for the one at Yakima had not yet been evaluated, and the writer was not convinced that there were no others.

In March the makers, the users, their lawyers and both governments met for a day in Toronto. The meeting drew up a list of the changes that the users wanted. By Rose's account the physicists resolved that whatever was done to the program, the answer had to include something that was not a program, and they asked for a monitor on every machine that would measure each pulse of the beam.

The final plan, dated July 21, 1987, had the independent circuit. It had the potentiometer on the turntable, twenty-two months after the consultant in Hamilton had asked for one. Any fault in the dose would shut the machine down, and P would not bring it back. The numbered messages became words. The two faults were to be mended, and there were twenty-three other changes to the program, some of them to errors found on the way. When a full safety analysis was finished in November 1988, this time with the program included, it called for ten more changes to the hardware.

<figure>
  <img src="/static/img/malfunction-fifty-four/gao-case-39.jpg" alt="A typed form headed Case number 39, Medical linear accelerator, Therac-25. The cause is given as Two software defects that may cause massive radiation, the health consequences as Patient death, the recall date as 06/03/87 and the quantity as 5 accelerators">
  <figcaption>The recall of the five American machines, as Congress's auditors summarised it: case 39 of a study of medical devices recalled between 1983 and 1988. US General Accounting Office, <em>Medical Device Recalls</em>, October 1989.</figcaption>
</figure>

There was one more experiment. That autumn David Judd, the physicist at Yakima, had the full set of safety devices on his machine, among them a monitor that measured each pulse, and with a representative of AECL he set out to make it have an accident. Rose described what they did. They put hard plastic on the table to take the beam. They disconnected the safety devices one at a time. They brought the upward arrow back. They loaded the old program, with its faults in it. Even then, by Rose's account, the monitor shut the machine down.

No accident with a Therac-25 has been reported since the changes were made. Miller wrote in 1987 that the FDA could not say with certainty that every fault in the program had been found. His confidence was in the safety features that had been added, in the hardware and in the program, to keep such a fault from doing harm. "I, for one," the same paper says, "will not be surprised if other software errors appear with this or other equipment in the future."

The first woman, in Marietta, lived until 1990, without the use of her arm, and died in a road accident. The woman at Yakima was left, after surgery and skin grafts, with a minor disability and some scarring. The first man at Tyler lost the use of his arm, then his legs and his voice, and died five months after his treatment. All the lawsuits were settled out of court. Tyler sent its machine back. The law on reporting was changed in 1990, so that hospitals, and not only manufacturers, had to tell the government when a device hurt someone. AECL's medical division was dissolved in 1988 and carried on under another name.

When Rose asked AECL about the accidents for the 1994 article, it sent a statement. It said that the company had reacted quickly to investigate and to inform the two governments, and that the 1993 account "does not in places accurately describe the events" or give enough credit for that. Rose asked which parts were inaccurate. A spokesman said that the errors were matters of detail that the company did not want to go into. "We regret that this occurred," he said.

Hager went on working in the same field for the rest of his career. In the interview published in 2024 he said that he would always regret that there had been two accidents at Tyler and not one. If he had questioned the operator more closely after the first, he thought, there might have been a clue.

## What it taught

The program in the Therac-25 was reliable. It had worked tens of thousands of times before it hurt anyone. That was taken to mean that it was safe, which is a different thing. A reliable machine does what it usually does. A safe one has something in it that is ready for the day when it does not.

Four times AECL's engineers tried to make the accident happen and could not, at Hamilton, twice for Tyler, and at first at Yakima. In Tyler that March, a thing that could not be repeated was taken for a thing that the machine had not done. Over the first burn at Yakima they did not get as far as trying, and a thing for which nobody knew a cause was written down as impossible. The figure of five orders of magnitude was a calculation about a switch. It reached Yakima as a fact about the machine, and there it outweighed a burn that people could see.

The complication is that the fuses had done the same thing. They protected the patients of the Therac-20, and they also hid the fault, because a machine that catches its own mistakes gives people little reason to look for them. A safeguard that works quietly can also be a gauge that nobody is reading. The lesson of Chicago is to keep the fuse, and to ask, each time it blows, what it has just prevented.

The truest instruments in this story were not on the console. They were a woman who said that she had been burned, a man beating on a door, and an operator who could remember what her fingers had done. The machine said 6, and it was believed, because it was a number.

## Sources

- Nancy G. Leveson and Clark S. Turner, "An Investigation of the Therac-25 Accidents," *IEEE Computer* 26, no. 7 (July 1993), 18–41: the main source for the machine, all six accidents, the two faults, and the letters, FDA memoranda and testimony quoted here. [Reprint at MIT, in five parts](https://web.mit.edu/6.033/2004/wwwdocs/papers/Therac_1.html).
- Nancy G. Leveson, "Medical Devices: The Therac-25," appendix to *Safeware: System Safety and Computers* (Addison-Wesley, 1995): the author's revised account; the Yakima physicist's report, the Hamilton clinic's own device, and the probabilities in the 1983 analysis. [Bowdoin College copy](https://tildesites.bowdoin.edu/~allen/courses/cs260/readings/theraclong.pdf).
- Nancy G. Leveson and Clark S. Turner, "An Investigation of the Therac-25 Accidents," Technical Report 92-108, University of California, Irvine (November 1992): the longer first version, with the fullest list of documents and the place and date of the first users' meeting. [eScholarship](https://escholarship.org/uc/item/5dr206s3).
- Fritz Hager, "How to Produce a Malfunction 54 on a AECL Therac-25 Linear Accelerator" (undated): the procedure, as reproduced by the ComputingCases project. [ComputingCases.org](https://computingcases.org/case_materials/therac/supporting_docs/therac_resources/produce_malfuction_54.html).
- Natalia Silvis-Cividjian, "Therac-25 Accidents: We Keep on Learning From Them," *Computer* 57, no. 12 (December 2024), 69–78: Hager's recollections of both Tyler accidents, the daily malfunctions, the calls to other hospitals and the measurement with the water tank, with his photograph of the flash. [Vrije Universiteit Amsterdam](https://research.vu.nl/ws/portalfiles/portal/399472131/Therac-25_Accidents_We_Keep_on_Learning_From_Them.pdf).
- "'Malfunction 54': 4 decades ago, Tyler physicist prevented nationwide tragedy," KLTV, Tyler (19 May 2026): a television interview with Hager; the flash on the monitor and the call from Marietta. [KLTV](https://www.kltv.com/2026/05/19/malfunction-54-4-decades-ago-tyler-physicist-prevented-nationwide-tragedy/).
- Barbara Wade Rose, "Fatal Dose," *Saturday Night* (June 1994): interviews with Still and Judd, the March 1987 meeting, the test at Yakima that autumn, the later life of the Marietta patient, and AECL's statement. [Canadian Coalition for Nuclear Responsibility](http://www.ccnr.org/fatal_dose.html).
- US General Accounting Office, *Medical Device Recalls: Examination of Selected Cases*, GAO/PEMD-90-6 (October 1989), 60: the recall as recorded by the government, and the second figure. [Internet Archive](https://archive.org/details/DTIC_ADA215436).
- International Atomic Energy Agency, *Lessons Learned from Accidental Exposures in Radiotherapy*, Safety Reports Series No. 17 (2000), 21–22: an independent summary, which does not name the machine. [IAEA](https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1084_web.pdf).
- Jonathan Jacky, "Safety-Critical Computing: Hazards, Practices, Standards and Regulation" (first published in *The Sciences*, 1989): the price of the machine, the forty messages a day, and the Therac-20 in Chicago. [University of Washington](https://staff.washington.edu/jon/pubs/safety-critical.html).
- Richard Saltos, *Boston Globe* (20 June 1986), page 1, as excerpted in *RISKS Digest* 3, no. 9: the first national reports, and the discovery at Tyler late on the night of April 11. [RISKS Digest](https://catless.ncl.ac.uk/Risks/3/9).
- Jason Scott, "DEC VT100 terminal" (2013), photographed at the Living Computer Museum, CC BY 2.0: the first figure, reduced in size. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DEC_VT100_terminal.jpg).
