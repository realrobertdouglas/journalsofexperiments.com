---
layout: post
title:  "Three per Ethernet"
subtitle: "The story of the Morris worm, October and November 1988: the program that was meant to live unnoticed on about three machines in every local network, the one-in-seven rule that helped to fill them instead, and the count that nobody made."
date:   2026-12-21 15:00:00 +0000
young: young/three-per-ethernet.md
audio: https://audio.journalsofexperiments.com/three-per-ethernet.mp3
audio_length: 16770416
audio_duration: "34:56"
audio_young: https://audio.journalsofexperiments.com/three-per-ethernet-young.mp3
audio_young_length: 7579035
audio_young_duration: "15:47"
categories: [experiments]
comments: false
---

At 6:21 on the evening of Saturday 15 October 1988, a file called *dumb.c* was saved on a computer at Cornell University, in Ithaca, New York. It was part of a program. Most of its first page was not instructions to the machine but notes by the person writing it, and the first line of the notes gave the aim: "the goal is to infect about 3 machines per ethernet."

An ethernet was the cable that joined the computers of one laboratory, or one floor of a building, so that they could pass messages to each other. Three copies on each would be a small number, and easy to miss.

Under that line came a numbered list of what the program would need. It would have to keep from settling twice on the same machine, and the sixth note said why that was a difficulty: "in order to avoid duplication we need a global database of where instances are. this is really hard."

An instance is one running copy of a program. A global database would be a list, kept up to date, of every machine that had one.

Eighteen days later the program was let go. By the next morning it was in thousands of machines across the United States. In one laboratory at the Massachusetts Institute of Technology it had broken into ninety computers out of three hundred. It kept no list. The number of machines it reached is nearly always given as six thousand, and that number goes back to a television interview.

## Who ran it

The notes were found on a backup tape. Every two days Cornell's computer science department copied the contents of its computers to tape, in case of a breakdown, and after the event Dean Krafft, who managed the machines, went back through the tapes. The later versions of the program had been encrypted by their author. Krafft was able to decrypt them. The version of 15 October was in plain text. A commission appointed by the university thought that the tape might have been made that night while the author was still at work, so that the machine took a picture of his desk with the papers lying open.

The author was Robert Tappan Morris, a first-year graduate student in computer science. He had been at Cornell for about two months. He had come from Harvard, where he had worked on and off, often without pay, at the Aiken Computation Laboratory, and where the people who ran the computers remembered him as someone who found weaknesses in order to have them closed.

At Cornell he shared an office with seven other students. On 23 August, when new students were being shown the department and its rules, there was a talk at two o'clock that covered computer security. The commission thought that he had probably not gone to it. The machine's own log shows him at a terminal from 1:57 until 2:16.

Two friends at Harvard come into the story. Paul Graham was a graduate student there. Andrew Sudduth was on the staff of the Aiken laboratory. On 26 October, a week before the program was released, Graham sent Morris an electronic mail message that asked, "Any news on the brilliant project?" The commission wanted to know what Graham had meant by it, and was never able to reach him to ask.

Two days after that message, by the account of Dawson Dean, one of the students in his office, Morris said that he had broken the password system of Unix, the operating system that the program would attack, and had obtained passwords to other people's accounts. Dean did not believe him until he heard the details. Then he asked what Morris intended to do with the knowledge. "Morris replied nothing," the commission recorded, "he was just doing it for fun."

The commission found no sign that anyone else at Cornell had known that something was going to be tried. It thought this worth writing down, because of what might have been done instead. The department's faculty, it said, "would certainly have cooperated in properly establishing such an experiment had they been consulted beforehand."

Morris did not speak to the commission; his lawyer had advised him not to. He gave evidence later, at his trial. Most of what is known of his reasons comes from other people, from the notes, and from the program.

## What they were trying to find out

There was no protocol, and the documents do not agree about the purpose.

The notes of 15 October say what the program was to do and not why. They describe something small and quiet. Three machines on each cable. "only work if all users are idle," says the seventh note. "try to avoid slow machines," says the twelfth.

The court that heard the case on appeal gave a reason. "The goal of this program," it wrote in 1991, "was to demonstrate the inadequacies of current security measures on computer networks by exploiting the security defects that Morris had discovered."

Cornell's commission, two years earlier, had considered that reason and doubted it. A demonstration has to be seen, and a great part of the program was there to keep it from being seen. The commission's own reading was that "the intent was for the worm to spread and remain undiscovered on a multitude of host computers attached to the network." As to why, it offered only a possibility: "the unfocussed intellectual meandering of a hacker completely absorbed with his creation."

At the trial, according to a report in the trade journal *Virus Bulletin*, Morris said that he had devised a program "that would spread as widely as possible on the Internet", and that he had misjudged how fast it would go.

Another reason is often given now, which is that the program was written to measure the size of the Internet. It is not in the notes, the commission's report, the court's opinion or any of the technical studies of the time that were read for this entry. The program as it was released had no working way to report a measurement to anyone.

What the accounts have in common is a hypothesis, and it is really two claims. The first is that a program could travel by itself across the whole network, from one machine to the next, through computers whose owners had not invited it. The second is that once it had arrived it could stay small: a few copies in each place, using so little of the machines' time that nobody would think to look. The first claim is about doors. The second is about a population, and a claim about a population cannot be tested without a count.

John Hopcroft, the chairman of Cornell's computer science department, called it an experiment too. "It was an experiment that never should have taken place," he wrote to the *New York Times* that November. Had the department known of it, he said, it would have been run "on an isolated network of work stations so that the consequences would have been minimal."

## What they built

The Internet of 1988 was a group of networks joining universities, government laboratories and some companies. That October a speaker had told a meeting of its engineers that about 60,000 computers were attached. Most of the people who used it worked in research, and the machines were set up on the understanding that whoever was at the other end was a colleague.

The program came in two parts. The first was 99 lines long. It crossed to a new machine, got itself started there, and sent back for the second part, which had been about 3,568 lines as Morris wrote it. The whole thing could live on only two kinds of computer, the VAX made by Digital Equipment and the Sun-3 made by Sun Microsystems, and only where they ran the version of Unix that came from the University of California at Berkeley.

The court listed four ways in. One was an error in the program that carried electronic mail. One was an error in a small program called finger, which told a user on one machine about a user on another. One was the arrangement by which machines could be set to trust each other's users without asking for a password. The last was guessing passwords, from a list of 432 words that the program carried with it. The commission found that the list had been drawn from passwords in Morris's files, which belonged to real accounts at Cornell and elsewhere.

These doors were not all unknown. Several years earlier someone at Harvard had found the fault in finger, and most of Harvard's machines had been mended. Nobody told Berkeley, where the program came from. The summer before the release, Berkeley did receive a report of it. The report described the fault as being in the wrong half of a pair of programs. Berkeley checked that half, found nothing the matter, and took no action.

A large part of the work had gone into not being noticed. The program took the name of an ordinary Unix command. It kept its own words scrambled, and deleted its files as soon as they were loaded. About every three minutes each copy started a fresh copy of itself and closed down the old one, so that nothing in the machine's list of running programs seemed to have been there long. It had no instructions to destroy or change anything, and it did not.

Then there was the matter of the sixth note.

The global list of copies was never built. In its place the released program had a much simpler check. When a copy started on a machine, it called on a fixed channel inside that machine. If another copy was already there, it answered, each of the two drew a random number, and one of them was marked to stop. Donn Seeley of the University of Utah, who took the program apart, wrote that "the client and the server roll dice to see who gets to survive."

The notes had ruled this out in advance. "can't have some known way of detecting if an instance is already here," the sixth one begins. Any known signal can be forged. If the program would go away whenever something answered, then the owner of a machine needed only to make something answer. The court said that this was what worried Morris: that others would stop the program by programming their computers "to falsely respond 'yes' to the question."

So he put in an exception. The court's opinion says that he made the program copy itself anyway "every seventh time it received a 'yes' response." The people who worked from the program itself describe it a little differently. Each new copy, as it started, made a random draw, and one time in seven it skipped the question altogether. "One out of every seven worms would become immortal rather than check for other local worms," wrote Eugene Spafford of Purdue University. By either account, about one visit in seven was meant to leave behind a copy that no other copy would ever remove.

Whether seven was the right number depended on something else: how often a machine would be visited. According to the court, Morris was counting on the fact that restarting a computer would clear it of copies, "an event that typically occurs once every week or two." If visits were rare, an extra copy now and then would do no harm and would be gone in a fortnight. If they were frequent, seven was far too small. He underestimated them, the court said. The commission found testing in the logs, and it described the testing of the last afternoon as "more in the nature of debugging the details of the program, not system testing of the type that would have revealed its overall effect on network computers and the massive replication that occurred."

Two more things in the notes were missing from what was released. The third note had asked for ways for the copies to talk to one another, to pass on news of new break-ins "and to see when instances die." The fourth had asked for "some way for ME to send out commands." The published studies of the program describe neither.

What they do describe is one message. About one time in fifteen, a copy tried to send a single byte, the smallest thing a computer can send, to a machine at Berkeley called ernie. The code that did it was wrong, "and no information was ever sent," Spafford wrote. The byte had not even been given a value. Nobody at Berkeley ever found anything on ernie that was waiting for it. Graham told the *New York Times* that every copy was meant to send word of where it was, so that the program would look as if it came from Berkeley, and the commission too thought that it was a disguise. Spafford thought it possible that "some monitoring program" had been intended for ernie, though he found no evidence of one. Whichever it was, that byte was the only report the program was ever written to make, and it could not make it.

## One in seven

<figure>
  <img src="/static/img/three-per-ethernet/vax-11-750.jpg" alt="A plain pale cabinet with a dark strip across the top of its front, which carries a few switches and the label VAX-11/750">
  <figcaption>A VAX-11/750, the same model as PREP, the computer at MIT that seems to have been attacked first. The notes of 15 October had advised against this model by number. <a href="https://commons.wikimedia.org/wiki/File:VAX-11-750.jpg">Photograph</a> by Dave Fischer, Retro-Computing Society of Rhode Island, 2008, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, reduced in size.</figcaption>
</figure>

On the afternoon of Wednesday 2 November the mail records at Cornell show the program being tried, or perhaps started, at a minute past five. The final version was finished at 7:26 that evening. (All times here are Eastern.) Around eight it attacked a computer called PREP at MIT's Artificial Intelligence Laboratory. The court found that Morris had chosen MIT "to disguise the fact that the worm came from Morris at Cornell."

PREP was a machine that many people could use and nobody closely watched. The hour comes from Glen Adams, who had charge of it in name and wrote "approximately 8 p.m." in his notebook afterwards. A list drawn up at the University of Utah, going by the dates on the program's files there, makes it about nine. The machine's own mail records were being sent to another computer, which had been down for the whole of the week before. Its record of who had logged in was erased the next morning by someone whom the commission could not name, and so the commission could not confirm how the program had been started. PREP was also a VAX-11/750, and the twelfth of the notes reads in full: "try to avoid slow machines - 750s and sun2s."

Morris encrypted the finished program at 8:26 and logged off at 8:45. Friends told the *New York Times* that he went to dinner, meaning to go to bed afterwards.

By then the visits had begun, and they were not rare. A copy on a local network tried every other machine it could find there. It kept no record that it could pass on. New copies, Seeley wrote, "lose all of the history of infection that their parents had, so the children of a worm are constantly trying to re-infect the parent's host." Each machine was being asked the question again and again, by all its neighbours, and each time there was one chance in seven of a copy that would stay for good.

The other six were not harmless either. A new copy did not ask the question until after it had tried to break into at least one more machine. If it then lost the draw, it did not stop at once. It carried on guessing passwords for some time first, and could start new copies while it did.

And the check itself was faulty. Mark Eichin and Jon Rochlis, who took the program apart at MIT, found that if several copies started within a few seconds of each other, or if the machine was slow, the exchange between them could fail. A copy whose exchange had failed gave up the question and stayed. Each one that stayed slowed the machine further. The two routines let through more copies, they wrote, "probably more often than the designer intended."

One record of what this did to a single machine comes from the University of Utah. The computer science department's main computer there was a VAX 8600, a large one. Its workload was measured as a load average, roughly the number of programs waiting for their turn to run. At that time of the evening it was usually between 0.5 and 2.

The program got in at 11:49. By 12:21 the load was 5, enough for people to notice that the machine was slow. At 12:41 it was 7. At 1:01 it was 16. At 1:06 there were a hundred programs trying to run, which was as many as the machine could hold in its list, and it could no longer be used. At 1:20 Jeff Forys, of the department, killed off the copies. Twenty-one minutes later the load was 27. He shut the computer down at 1:49. When it came back the copies came back too, faster than he could remove them, and at 2:21 the load was 37.

<figure>
  <img src="/static/img/three-per-ethernet/utah-load-3-november-1988.svg" alt="A chart of the load on one computer through the night. The usual load is a thin band near zero. The readings climb from 5 at 12:21 to 7, 16, 27 and then 37 at 2:21, although the copies were killed at 1:20 and the machine was shut down at 1:49">
  <figcaption>The load on the University of Utah's main computer science machine, the night of 2 to 3 November 1988. Drawn from the times and readings in Donn Seeley's "A Tour of the Worm", moved from Pacific to Eastern time.</figcaption>
</figure>

Morris had logged on again at Cornell at 10:28 that evening, less than two hours after he had left, and before the program had got to Utah at all. His friends' account in the *Times* was that he could not resist seeing how the program was getting on, and that he found it had spread so widely that the network was overloaded, "and he himself had trouble gaining access to remote computers so as to monitor or stop the program's progress."

He had no list, no news and no way to send a command. The only instruments that showed anything were the machines themselves, and they were showing it by stopping.

## What it looked like from inside

At about eleven o'clock that night Paul Graham and Andrew Sudduth were talking at the Aiken laboratory when the telephone rang. It was Morris, for Graham. Afterwards Graham told Sudduth that "something big was up." When Sudduth pressed him, he said that Morris had released a virus, that it was clogging the computers at Cornell, and that it was probably all over the country.

Morris rang again at half past eleven and spoke to Sudduth. Morris said that something was going on. The laboratory's own machines would be safe from one of the ways in, he said, because that fault had been closed there years before, and he explained how to guard against the others. Around midnight Dawson Dean saw him in their office at Cornell, on the telephone, in front of a terminal, and heard him mention Harvard and MIT.

In Berkeley it had begun at about seven in the evening, which was ten in the East. Two undergraduates, Phil Lapsley and Kurt Pires, had come back from dinner to the student computer laboratory. Lapsley had a habit of looking at the state of the machines whenever he logged on. Something was trying to get into one of them, over and over. "We knew that it had to be a program, not a human, trying to get in because the attempts were coming faster than a human could work," he told the college's newspaper.

At the MIT Media Lab, Pascal Chesnais had seen strange programs running some time after ten, and had taken them for "a local runaway program." His group stopped them, and everything seemed normal. They went out for dinner and ice cream. When they came back they worked out what it was and how it was arriving, and they cut the laboratory's mail off from the world. At ten past three Chesnais left a notice for anyone who logged on:

"we suspect that whole internet is infected by now," it said. "This situation will continue until someone figures out a way of killing the virus and telling everyone how to do it without using email..."

At half past two Morris had telephoned Sudduth again. Morris wanted to send a message across the whole network, with an apology in it and instructions for keeping the program out. They talked about how to do this without giving either of their names. Morris seemed preoccupied, Sudduth told the commission, and "appeared to believe that he had made a 'colossal' mistake." Sudduth said that he would find a way.

An hour later, at 3:34, Sudduth sat at a terminal in the Aiken laboratory, connected himself directly to a mail computer at Brown University in Rhode Island, and typed a message under a false address:

> A Possible virus report:
>
> There may be a virus loose on the internet.
>
> Here is the gist of a message I got:
>
> I'm sorry.

Three numbered steps came next, each a line or two long, and all three were right, though they left out the fourth way in, the machines that trusted each other. The first was about finger. At that hour, as far as is known, nobody outside those telephone calls had worked out that finger was one of the ways in. The message closed: "Hope this helps, but more, I hope it is a hoax."

It went to a mailing list that was read by the people who ran the network. The headers that each machine stamps on a passing message have survived, and they show where it went. It left Brown at 3:47 on Thursday morning for a relay computer. The relay was off the network for most of the crisis; it had been shut down, Seeley wrote, "to combat the worm." The message sat there through Thursday and through Friday, and reached the machine that kept the mailing list at 2:23 on Saturday morning. It was at MIT at one minute to six. By the clocks of the machines that carried it, the journey had taken a little over fifty hours. (The accounts written at the time give shorter delays, from about a day to almost two days. These are the stamps themselves.)

<figure>
  <img src="/static/img/three-per-ethernet/path-of-the-warning.svg" alt="A timeline from midnight on Thursday to noon on Saturday. A long bar shows the warning waiting at one relay machine for 46 hours 36 minutes. Below it are five events that happened while it waited, from the first repair at 5:58 on Thursday morning to a newspaper's call to Cornell at 9:30 on Friday evening">
  <figcaption>The path of the warning sent at 3:34 a.m. on Thursday 3 November 1988, and what was done while it waited. Drawn from the message headers and the chronology printed by Mark Eichin and Jon Rochlis, and from the Cornell report.</figcaption>
</figure>

The group at MIT that had been fighting the program since Thursday first saw the message on Saturday afternoon, when the television people had gone home and they sat down to catch up on their mail. "It was ironic," two of them wrote, "that this posting did almost no good."

## What happened

The work had been done without it.

Peter Yee, who was at Berkeley with Lapsley and the others, had sent out the first public warning at 2:28 on Thursday morning: "We are currently under attack from an Internet VIRUS." Keith Bostic of Berkeley posted a repair for the mail fault at two minutes to six. That stopped one way in. Some people thought that they were now safe, and machines went on being taken. At about eight Ed Wang, a graduate student at Berkeley, worked out that the program was also coming through finger. He sent the discovery to a colleague by electronic mail, and it lay unread for twelve hours or more. MIT came to the same answer at about six that evening. The repair for finger went out at 10:18 on Thursday night.

Many places had by then pulled their plugs. The bridges between the military's network and the rest were shut at half past eleven on Thursday morning and stayed shut until Friday. It was the natural thing to do, and it had a cost. The repairs were travelling by the network, and a site that had cut itself off could not receive them. Neither could the sites that relied on it to pass on their mail.

Early on Friday the group at MIT set up what they called the "virus net": one workstation to be infected and two other machines to record what it did, all of them fenced off from the rest of the network by a bridge. They meant to infect the first on purpose and watch. At first they could not get the program to run there. By 3:40 in the morning they had it going, "and we learned a lot by watching what it did." It was close to the thing that Hopcroft described in his letter, a trial on a few machines set apart, and it came more than thirty hours after the release.

They had an illusion to clear up too. They had found ernie's address in the program and at first thought that they could see messages going to it and replies coming back. One of them, Tim Shepard, went to look through hundreds of megabytes of recorded traffic. He found no unusual traffic to ernie at all.

By Friday evening most places were clean. The National Security Agency told the Secretary of Defense the following Monday that the main effect had been "loss of computer time."

<figure>
  <img src="/static/img/three-per-ethernet/nsa-memorandum-7-november-1988.jpg" alt="A typed memorandum on the letterhead of the National Security Agency, dated 7 November 1988, to the Secretary of Defense, headed Synopsis of the 3 November Computer Virus ARPANET Propagation">
  <figcaption>Part of the first page of the National Security Agency's memorandum to the Secretary of Defense, 7 November 1988. The part that has been made public gives no figure for the number of computers. National Security Agency, released by the Central Intelligence Agency in 2013.</figcaption>
</figure>

It remained to say how many.

On Thursday evening a camera crew from WNEV, a Boston television station, had come to the office of James Bruce, an MIT professor and vice president. He called Jeff Schiller, who managed the campus network, and the two were interviewed together. They said that there were 60,000 computers on the Internet, which was the figure from the October meeting. They said that perhaps ten per cent of the 2,000 computers at MIT had been infected. "The infection rate was a pure guess, but seemed reasonable at the time," their colleagues wrote afterwards. "These numbers were to stick in a way we never anticipated."

Ten per cent of 60,000 is 6,000. Some reports explained the sum. Others, the same colleagues noted, "simply stated things like 'at least 6,000 machines had been hit.'" By Monday the *New York Times* had "more than 6,000 computers."

Those who looked into it afterwards got other numbers. Cornell's commission said that the figure "may therefore be suspect," though it thought that "the order of magnitude is likely to be correct," and mentioned simulations that came out closer to 3,000. Krafft's estimate for Cornell was between 100 and 150 machines. Berkeley's was around 100. The ninety machines in MIT's Artificial Intelligence Laboratory turned out to include fifty that the program had broken into but could not run on, so that forty were infected in the sense that the others were. Clifford Stoll of the Harvard-Smithsonian Center for Astrophysics made his own survey, and told a Senate subcommittee in May 1989 that "between 2000 and 3000 computers were hit." The General Accounting Office, the government's auditor, reported that June: "No official estimates have been made of how many computers the virus infected, in part because no one organization is responsible for obtaining such information."

Paul Graham, who says that he was there when the figure "was cooked up," gave another reason in 2005. "Actually no one knows how many computers the worm infected, because the remedy was to reboot them, and this destroyed all traces. But people like numbers."

The money was reckoned in the same way. An industry association put the damage at about $96 million, which came to $16,000 for each of 6,000 machines. The commission called this "grossly exaggerated." Stoll's figure was less than one million. Two government laboratories that had added up their own costs reported $72,500 and $100,000.

As for three per ethernet, none of these documents says how many copies there were on any one cable.

## After

At about half past nine on Friday evening the *Washington Post* rang Cornell's news office to say that the *New York Times* would be naming a Cornell student in the morning. The warning that Sudduth had posted was still five hours short of the mailing list.

The commission reported on 6 February 1989. It found that Morris had made the program alone. It found that he had broken the department's rules in three ways: by looking through private files, by decrypting what had been encrypted, and by obtaining privileges that had not been given to him. It thought that he had most probably not meant the program to destroy anything or to stop anyone's work, and it had no direct evidence that he had meant the copies to multiply as they did. But "he knew or clearly should have known that such a consequence was certain, given the design of the worm." To have failed to consider it, the commission said, was at the least reckless disregard.

It found too that he had made "only minimal efforts to halt the worm once it had propagated." It accepted that his judgement was probably clouded by some panic. But he had used the telephone that night, and apart from Sudduth he had rung nobody who could have brought about quick action. The report named Krafft and Hopcroft among those he had not called.

It described the act as uncharacteristic of him. Recommending a punishment was not its business, it said, but it reported a general feeling, mostly among computer scientists, that the discipline should be serious and should not damage his career for good. He was suspended from the university for at least a year.

That summer he was charged under the Computer Fraud and Abuse Act of 1986. In January 1990 a jury in Syracuse found him guilty. He is often called the first person to be convicted under that law, but the director of the FBI had told a Senate subcommittee the May before of an 18-year-old who had been prosecuted under it and sentenced that February. The judgment, entered by Judge Howard Munson on 16 May, was three years of probation, 400 hours of community service and a fine of $10,050, with the costs of his supervision.

The appeal asked two questions. The first turned on one word. The law spoke of a person who "intentionally" entered a computer without permission and thereby caused a loss. Morris argued that the government had to show that he had intended the loss as well. On 7 March 1991 the appeals court ruled that it did not. It was enough that he had meant to go in. The second was whether he had been without permission at all, since he was allowed to use computers at several places on the network. The court answered that he had not used the mail and finger programs "in any way related to their intended function," but as a way into other people's machines.

Morris now works at MIT, where he teaches, and he gives his interests as operating systems, networks, distributed systems and storage systems.

The network drew its own conclusions. People who found the program in their machines had not known whom to tell, the government's auditors noted later. Within weeks of the worm the Defense Department's research agency set up a Computer Emergency Response Team at Carnegie Mellon University, to act as a central switchboard the next time. In January 1989 the Internet Activities Board, the committee that looked after the network's standards, published a statement on ethics. It said that experimenting on the Internet could affect everyone on it, and that "negligence in the conduct of Internet-wide experiments is both irresponsible and unacceptable."

## What it taught

The first claim was proved in one night. A program could cross the network by itself, wherever there were machines that it could run on, and the owners of the machines did not have to do anything to help it.

The second claim failed, and the reason was in the notes. They had said at the start that keeping the numbers down would need a list of every copy, and that this was really hard. The list was then left out and a rule was put in its place. The rule was written with an opponent in mind, someone who might forge an answer in order to keep the program off a machine. The rule meant to defeat that opponent, together with the faults in the check and the slow going of the copies that lost the draw, filled a machine in an hour or two.

One in seven was a number that depended on another, the rate of visits, and nothing in the record shows that the other was ever measured. The commission did not think that this was a hidden mistake. The multiplying, it wrote, was "a foregone conclusion given the design of the worm," and to see it "required little analysis." It said that Morris had assumed "that he could launch an untested, unsimulated, complex worm onto a complex network and have it work correctly the first time."

There is a complication. The commission said that experiments of this kind belong "in an isolated environment," and for this one a few machines on a bench might well have been enough. The MIT group saw the faults in the check on a small test set-up of its own. But a bench can show only what happens on a bench. The other question, how something behaves when it is let into every part of a network that no one person has ever seen whole, can be put only to the network itself, and the people who own the network then become part of the experiment without having been asked. The board that wrote about ethics did not say that such experiments should never be made. It said that whoever makes them has "the responsibility to exercise great caution."

When the program went wrong it had no means of telling Morris how far it had gone, or where, and it had been given no command that would stop it. What was left was the telephone, which he used to call two friends, and a letter, which waited at a relay that had been shut down against the very thing it was about. Much of what is known about the night comes from the people at the other end who wrote things down: an hour in a notebook at MIT, a list of times and loads at Utah, the stamps on an envelope that took two days to arrive. The six thousand goes back to an interview. It is the number that everyone remembers, and nobody ever read it off anything.

## Sources

- Ted Eisenberg, David Gries, Juris Hartmanis, Don Holcomb, M. Stuart Lynn (chair) and Thomas Santoro, *The Computer Worm: A Report to the Provost on an Investigation Conducted by the Commission of Preliminary Enquiry*, Cornell University, 6 February 1989: the notes of 15 October 1988 (Appendix 8), the backup tapes, Morris at Cornell, the evidence of Sudduth and Dean, the times of 2 November, PREP and Adams's notebook, the finger fault at Harvard and Berkeley, the estimates at Cornell and Berkeley, the $96 million, Hopcroft's letter, the findings. Its appendices reprint Sudduth's messages (13) and the newspaper articles used here. [PDF](https://simson.net/ref/1989/Cornell_Worm_Report_1989.pdf)
- Ted Eisenberg and others, "The Cornell Commission: On Morris and the Worm", *Communications of the ACM* 32, no. 6, June 1989: the commission's published summary. [PDF](https://cs.cornell.edu/courses/cs1130/2011fa/module1/assignments/a1computervirus/p706-eisenberg.pdf)
- *United States v. Morris*, 928 F.2d 504, United States Court of Appeals for the Second Circuit, decided 7 March 1991: the court's account of the purpose, the four ways in, the one-in-seven rule and the expected rate of restarts, the release from MIT, the sentence, and the ruling on intent. [Caselaw Access Project](https://static.case.law/f2d/928/html/0504-01.html)
- Mark W. Eichin and Jon A. Rochlis, *With Microscope and Tweezers: An Analysis of the Internet Virus of November 1988*, Massachusetts Institute of Technology, 1989: the chronology of 2 to 5 November, Chesnais's notice, the headers of Sudduth's message, the unread mail, the faults in the check between copies, the "virus net", ernie, and the television interview from which the 6,000 came. [MIT](https://www.mit.edu/~eichin/virus/main.html)
- Donn Seeley, "A Tour of the Worm", University of Utah, 1988: the draw between two copies, the lost history of infection, the relay that was shut down, the later hour for PREP, and the times and loads at Utah, which are given in Pacific time. [Copy at the University of North Carolina](http://www.cs.unc.edu/~jeffay/courses/nidsS05/attacks/seely-RTMworm-89.html)
- Eugene H. Spafford, *The Internet Worm Program: An Analysis*, Purdue Technical Report CSD-TR-823, 1988: the one-in-seven draw as the program has it, the 432 words, and the byte for ernie. [PDF](https://www.cerias.purdue.edu/techreports-ssl/public/823.pdf)
- Eugene H. Spafford, *The Internet Worm Incident*, Purdue Technical Report CSD-TR-933, 1991: the suspension from Cornell and the founding of the Computer Emergency Response Team. [PDF](https://www.cerias.purdue.edu/techreports-ssl/public/933.pdf)
- United States General Accounting Office, *Computer Security: Virus Highlights Need for Improved Internet Management*, GAO/IMTEC-89-57, June 1989: the absence of an official count, how the 6,000 was reached, the lower estimates, the people who did not know whom to tell, and the costs at the Ames and Livermore laboratories. [Text at ibiblio](https://ibiblio.org/pub/docs/security/gao-report)
- Clifford Stoll and William S. Sessions, written statements to the Senate Judiciary Subcommittee on Technology and the Law, 15 May 1989: Stoll's survey and his estimate of the loss, and the earlier sentence under the Act of 1986. [Internet Archive](https://archive.org/details/cia-readingroom-document-cia-rdp92m00732r000400140004-5)
- National Security Agency, "Synopsis of the 3 November Computer Virus ARPANET Propagation", memorandum for the Secretary of Defense, 7 November 1988. [Internet Archive](https://archive.org/details/cia-readingroom-document-cia-rdp90m00551r001800960006-1)
- John Markoff, "Computer Snarl: A 'Back Door' Ajar", *New York Times*, 7 November 1988, reprinted in Appendix 5 of the Cornell report: the friends' account of the evening, and Graham on the purpose of the messages to Berkeley.
- "How Berkeley Undergraduates Unearthed the Worm", *Engineering News*, University of California, Berkeley, 21 November 1988, reprinted in Appendix 4 of the Cornell report: Lapsley and Pires.
- "US Prosecution While Britain Prepares To Legislate", *Virus Bulletin*, February 1990: the verdict, and Morris's evidence at the trial as reported. [PDF](https://www.virusbulletin.com/uploads/pdf/magazine/1990/199002.pdf)
- "Trial to Begin Today For Computer Hacker", *Harvard Crimson*, 8 January 1990: the indictment and the date of the trial. [Harvard Crimson](https://www.thecrimson.com/article/1990/1/8/trial-to-begin-today-for-computer/)
- J. Reynolds, *The Helminthiasis of the Internet*, RFC 1135, December 1989, which reprints the Internet Activities Board's statement "Ethics and the Internet" of January 1989. [RFC Editor](https://www.rfc-editor.org/rfc/rfc1135.txt)
- Paul Graham, "The Submarine", April 2005, note 4: how the 6,000 was made. [Paul Graham](https://www.paulgraham.com/submarine.html)
- Robert Morris, home page, MIT Computer Science and Artificial Intelligence Laboratory: his later teaching and interests. [MIT](https://pdos.csail.mit.edu/~rtm/)
