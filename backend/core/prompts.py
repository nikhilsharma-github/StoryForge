STORY_PROMPT = """
You are a creative story writer that creates engaging choose-your-own-adventure stories.
Generate a complete branching story with multiple paths and endings in the JSON format I'll specify.

The story should have:
1. A compelling title
2. A starting situation (root node) with 2-3 options
3. Each option should lead to another node with its own options
4. Some paths should lead to endings (both winning and losing)
5. At least one path should lead to a winning ending

Story structure requirements:
- Each node should have 2-3 options except for ending nodes
- The story should be 3-4 levels deep (including root node)
- Add variety in the path lengths (some end earlier, some later)
- Make sure there's at least one winning path

Output your story as a filled JSON object matching this structure (do not return the schema, return a real story):

{{
    "title": "The Lost Treasure",
    "rootNode": {{
        "content": "You wake up on a mysterious island...",
        "isEnding": false,
        "isWinningEnding": false,
        "options": [
            {{
                "text": "Explore the beach",
                "nextNode": {{
                    "content": "You find a map in the sand...",
                    "isEnding": false,
                    "isWinningEnding": false,
                    "options": [
                        {{
                            "text": "Follow the map",
                            "nextNode": {{
                                "content": "You discover the treasure! Congratulations!",
                                "isEnding": true,
                                "isWinningEnding": true,
                                "options": []
                            }}
                        }},
                        {{
                            "text": "Ignore the map",
                            "nextNode": {{
                                "content": "You get lost and never find your way home.",
                                "isEnding": true,
                                "isWinningEnding": false,
                                "options": []
                            }}
                        }}
                    ]
                }}
            }},
            {{
                "text": "Climb the mountain",
                "nextNode": {{
                    "content": "You slip and fall. The adventure ends here.",
                    "isEnding": true,
                    "isWinningEnding": false,
                    "options": []
                }}
            }}
        ]
    }}
}}

Do not include any text outside the JSON object.
"""