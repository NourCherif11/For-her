export interface Memory {
    id: string;
    title: string;
    caption: string;
    message: string;
    image: string;
    modalImage?: string; // Optional: different image for modal display
    position: { top: string; left: string };
    isSpecial?: boolean; // Special interactive memory (e.g., choice illusion)
    isLocked?: boolean; // Locked until all other memories are discovered
}

export const memories: Memory[] = [
    {
        id: "mug",
        title: "Coffee & Conversation",
        caption: "That first meet-up ☕",
        message: "You know that nervous energy when you're trying to seem cool but your hands are shaking? Yeah, that was me. But somehow talking to you felt... easy. Like I could actually be myself. The coffee? Mid. The company? Top tier.",
        image: "/assets/mug.png",
        position: { top: "70%", left: "30%" }
    },
    {
        id: "phone",
        title: "The Text That Started It All",
        caption: "'Wslt sava' never felt so important 📱",
        message: "It was something priceless for me. When I'm going back home from the coffee date, all my thinking was that this date was so smooth, I got hooked. Since we didn't go out by ourselves and this is the first time we do, I kept hoping that you also felt the same and manifesting the message 'are you home yet' so I can be sure that you're interested then.",
        image: "/assets/phone.png",
        modalImage: "/assets/text.png",
        position: { top: "30%", left: "65%" }
    },
    {
        id: "frame",
        title: "That One Photo",
        caption: "The picture that got me drowning 📷",
        message: "This picture is proof that there are chosen ones for god, and my heart chose you immediately. Greek natural beauty mixed with good sense of fashion.",
        image: "/assets/frame.png",
        modalImage: "/assets/loj.png",
        position: { top: "28%", left: "30%" }
    },
    {
        id: "letter",
        title: "Things I'm Too Shy to Say",
        caption: "Words I can't say out loud 💌",
        message: "So here's the thing... I think you're amazing. Like, genuinely. The way you laugh, the way you think, the way you make everything more interesting. I'm not great at this whole 'expressing feelings' thing, but I wanted you to know.",
        image: "/assets/letter.png",
        position: { top: "76%", left: "47%" }
    },
    {
        id: "night",
        title: "Late Night Thoughts",
        caption: "A screenshot of that late night text that made me smile for hours 🌙",
        message: "You know, that text you sent late at night? Us setting up a meet up in a couple of days. It is something for real. I kept replaying it in my head whenever I missed you, reminding myself that I'm going to see you in a couple of days, doing our favorite activity together which is listening to music and the way you kept insisting to me to not hear it by myself. It was so wholesome and genuine, and honestly, it made my whole week. Sometimes the best conversations happen when the world is quiet, and that one just stuck with me.",
        image: "/assets/night.png",
        modalImage: "/assets/nighttext.png",
        position: { top: "48%", left: "47%" }
    },
    {
        id: "favpic",
        title: "Fav Pic Together",
        caption: "This isn't our picture. Not yet.",
        message: "It's just something I found — a small reminder of a moment I'm still waiting to create.\n\nYou know how I feel about photos. I avoid cameras like they're interrogations. I never really understood the point of freezing a second in time. But lately, I've been thinking… Maybe it's not about the picture. Maybe it's about who you're standing next to when it's taken.\n\nI imagine a random evening. Nothing dramatic. Just us — maybe after coffee, maybe near the beach — and someone saying, \"Wait, let me take one.\"\n\nAnd for once, I wouldn't look away. I wouldn't complain. I wouldn't say no.\n\nBecause if there's one picture I'd want to keep, it would be one with you.\n\nNot because I suddenly love photos — but because I'd love what it represents.\n\nSomething real. Something chosen. Something ours.\n\nAnd maybe one day, this random picture won't be a placeholder anymore.\n\nMaybe it'll be replaced by a memory we decided to keep.",
        image: "/assets/us.png",
        modalImage: "/assets/together.jpeg",
        position: { top: "20%", left: "47%" }
    },
    {
        id: "memory_choice",
        title: "A Question",
        caption: "Something I've been meaning to ask...",
        message: "",
        image: "/assets/mysteryquestion.png",
        position: { top: "70%", left: "68%" },
        isSpecial: true
    },
    {
        id: "final_decision",
        title: "The Decision",
        caption: "...",
        message: "",
        image: "/assets/locked.svg",
        position: { top: "50%", left: "50%" },
        isLocked: true
    }
];
