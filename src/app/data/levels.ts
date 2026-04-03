export interface Level {
  id: number;
  sector: 'Foundations' | 'Logic' | 'Vulns' | 'Elite';
  title: string;
  objective: string;
  hints: string[];
  flag: string;
  xp_reward: number;
  bits_reward: number;
}

const generateLevels = (): Level[] => {
  const levels: Level[] = [
    {
      id: 1,
      sector: 'Foundations',
      title: 'Hello Sentinel',
      objective: 'Establish base protocols and find the first flag.',
      hints: [
        'Byte: "Check the source code, Agent. Sometimes the obvious is hidden in plain sight."',
        'Byte: "Look for comments in the HTML. Developers often leave breadcrumbs."',
        'Byte: "The flag format is THM{...}. Try searching for that string."'
      ],
      flag: 'THM{WELCOME_AGENT_001}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 2,
      sector: 'Foundations',
      title: 'Network Handshake',
      objective: 'Intercept the initial handshake packet.',
      hints: [
        'Byte: "Use the Network tab in your DevTools. It records every whisper."',
        'Byte: "Look for a request to /api/handshake. The response might have what you need."',
        'Byte: "Headers can be just as revealing as the body. Check them all."'
      ],
      flag: 'THM{HANDSHAKE_SECURED}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 3,
      sector: 'Foundations',
      title: 'Cookie Jar',
      objective: 'Find the session cookie and decode its contents.',
      hints: [
        'Byte: "Cookies aren\'t just for eating. They store your identity here."',
        'Byte: "Check Application > Storage > Cookies. Is there something unusual?"',
        'Byte: "The value looks like Base64. Maybe you should decode it?"'
      ],
      flag: 'THM{COOKIE_MONSTER_DETECTED}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 4,
      sector: 'Foundations',
      title: 'Hidden Directories',
      objective: 'Discover the hidden /admin directory.',
      hints: [
        'Byte: "Robots.txt is a map for those who know how to read it."',
        'Byte: "Try common paths. /admin, /backup, /config... one will bite."',
        'Byte: "The server is hiding something. Brute force isn\'t always the answer."'
      ],
      flag: 'THM{ADMIN_VAULT_FOUND}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 5,
      sector: 'Foundations',
      title: 'Logic Gate 01',
      objective: 'Bypass the simple client-side validation.',
      hints: [
        'Byte: "Never trust the client. The browser is a playground you control."',
        'Byte: "If the button is disabled, can you enable it in the DOM?"',
        'Byte: "Check the JavaScript function that validates the input."'
      ],
      flag: 'THM{LOGIC_BYPASSED_01}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 6,
      sector: 'Foundations',
      title: 'Parameter Tampering',
      objective: 'Change the URL parameter to access another user\'s data.',
      hints: [
        'Byte: "IDOR is a common vulnerability. Can you see user 123?"',
        'Byte: "The ID in the URL is just a number. What happens if you change it?"',
        'Byte: "Sometimes the server doesn\'t check if you own the data."'
      ],
      flag: 'THM{IDOR_MASTER_06}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 7,
      sector: 'Foundations',
      title: 'Header Spoofing',
      objective: 'Spoof the User-Agent to look like a mobile device.',
      hints: [
        'Byte: "The server only talks to mobile devices. Can you lie about yours?"',
        'Byte: "Check the User-Agent header in your requests."',
        'Byte: "DevTools has a device emulation mode. It\'s very handy."'
      ],
      flag: 'THM{MOBILE_AGENT_SPOOFED}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 8,
      sector: 'Foundations',
      title: 'Base64 Secrets',
      objective: 'Decode the secret message hidden in the page.',
      hints: [
        'Byte: "It looks like gibberish, but it has a pattern. Ends with ==?"',
        'Byte: "Base64 is an encoding, not encryption. It\'s easy to reverse."',
        'Byte: "Check the data-secret attribute on the main container."'
      ],
      flag: 'THM{BASE64_DECODED_08}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 9,
      sector: 'Foundations',
      title: 'Hidden Form Fields',
      objective: 'Manipulate a hidden input field to change the price.',
      hints: [
        'Byte: "Hidden fields are still visible to those who look."',
        'Byte: "Inspect the form. Is there a field with type=\'hidden\'?"',
        'Byte: "Change the value before you click submit. Profit!"'
      ],
      flag: 'THM{PRICE_TAMPERED_09}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 10,
      sector: 'Foundations',
      title: 'Referer Check',
      objective: 'Bypass the Referer check to access the restricted page.',
      hints: [
        'Byte: "The server wants to know where you came from."',
        'Byte: "Can you change the Referer header to match the expected site?"',
        'Byte: "Sometimes the server just checks if the header is present."'
      ],
      flag: 'THM{REFERER_BYPASSED_10}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 11,
      sector: 'Logic',
      title: 'Logic Gate 02',
      objective: 'Find the flaw in the multi-step verification.',
      hints: [
        'Byte: "Step 1, Step 2, Step 3... can you skip to the end?"',
        'Byte: "The server might assume you finished Step 1 if you call Step 2."',
        'Byte: "Check if the session state is updated correctly at each step."'
      ],
      flag: 'THM{LOGIC_BYPASSED_11}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 12,
      sector: 'Logic',
      title: 'Neural Decryption',
      objective: 'Bypass the encryption and secure the vault.',
      hints: [
        'Byte: "The Signal Pulse is the key. Watch the resonance."',
        'Byte: "The encryption is weak. It uses a simple XOR with a fixed key."',
        'Byte: "The key is hidden in the background noise. Filter it out."'
      ],
      flag: 'THM{NEURAL_DECRYPTED_12}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 13,
      sector: 'Logic',
      title: 'Race Condition',
      objective: 'Exploit the race condition in the credit transfer.',
      hints: [
        'Byte: "Timing is everything. Can you send two requests at once?"',
        'Byte: "The server checks the balance, then subtracts. What if you do it twice?"',
        'Byte: "Use a script to send multiple requests in a very short window."'
      ],
      flag: 'THM{RACE_CONDITION_13}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 14,
      sector: 'Logic',
      title: 'JWT Manipulation',
      objective: 'Modify the JWT to gain admin privileges.',
      hints: [
        'Byte: "JSON Web Tokens are everywhere. Do you know how they work?"',
        'Byte: "The payload is Base64. Can you change your role to \'admin\'?"',
        'Byte: "Check if the server actually verifies the signature."'
      ],
      flag: 'THM{JWT_ADMIN_14}',
      xp_reward: 100,
      bits_reward: 50
    },
    {
      id: 15,
      sector: 'Logic',
      title: 'Password Reset Flaw',
      objective: 'Reset another user\'s password using the token leak.',
      hints: [
        'Byte: "Tokens shouldn\'t be in the URL. They leak in the Referer header."',
        'Byte: "Can you find where the reset token is being sent?"',
        'Byte: "Sometimes the token is predictable. Is it a timestamp?"'
      ],
      flag: 'THM{PASSWORD_RESET_EXPLOITED}',
      xp_reward: 100,
      bits_reward: 50
    }
  ];

  for (let i = 16; i <= 60; i++) {
    let sector: 'Foundations' | 'Logic' | 'Vulns' | 'Elite' = 'Logic';
    if (i > 45) sector = 'Elite';
    else if (i > 30) sector = 'Vulns';

    levels.push({
      id: i,
      sector,
      title: `${sector} Challenge ${i}`,
      objective: `Complete the ${sector.toLowerCase()} objective for level ${i}.`,
      hints: [`Hint 1 for ${i}`, `Hint 2 for ${i}`, `Hint 3 for ${i}`],
      flag: `THM{FLAG_LEVEL_${i}}`,
      xp_reward: 100,
      bits_reward: 50
    });
  }

  return levels;
};

export const LEVELS: Level[] = generateLevels();
