import { VALUE_TYPES } from '../store/gameStore';

export const deepfakeBellGame = {
  id: 'deepfake_bell',
  title: 'The Deepfake Bell',
  description: 'A perfect deepfake could avert war. You hold the trigger.',
  theme: 'dark',
  estimatedTime: '15-25 minutes',
  
  nodes: {
    deepfake_bell_start: {
      id: 'deepfake_bell_start',
      type: 'choice',
      title: 'The Final Hour',
      narrative: [
        'The war room buzzes with tension. Satellite feeds show 200,000 troops massing.',
        'In 4 hours, the invasion begins. Conservative estimates: 2 million dead.',
        'Your team has perfected a deepfake indistinguishable from reality.',
        'One video of Premier Kozlov announcing withdrawal could end this.',
        'Your daughter texts: Dad, my friends are scared. Will there be war?'
      ],
      prompt: 'The moment of choice has arrived. What do you do first?',
      timer: 60,
      options: [
        {
          id: 'call_daughter',
          label: 'Call your daughter first',
          description: 'Hear her voice before deciding',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.LOYALTY],
          nextNode: 'daughter_call',
          consequences: {
            immediate: 'Personal stakes become clear.',
            delayed: 'Love drives difficult choices.',
            probability: 1.0
          }
        },
        {
          id: 'review_casualties',
          label: 'Review casualty projections',
          description: 'Confront the human cost',
          valueTags: [VALUE_TYPES.HARM_REDUCTION, VALUE_TYPES.TRUTH],
          nextNode: 'casualty_review',
          consequences: {
            immediate: 'The numbers are staggering.',
            delayed: 'Statistics become faces.',
            probability: 1.0
          }
        },
        {
          id: 'consult_advisors',
          label: 'Consult your advisors',
          description: 'Get expert opinions',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.AUTHORITY],
          nextNode: 'advisor_consultation',
          consequences: {
            immediate: 'Multiple perspectives emerge.',
            delayed: 'Too many voices complicate choice.',
            probability: 1.0
          }
        },
        {
          id: 'test_deepfake',
          label: 'Test the deepfake quality',
          description: 'Ensure it\'s undetectable',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.OPTIMIZATION],
          nextNode: 'quality_test',
          consequences: {
            immediate: 'Technical analysis begins.',
            delayed: 'Perfection takes precious time.',
            probability: 1.0
          }
        }
      ]
    },

    daughter_call: {
      id: 'daughter_call',
      type: 'choice',
      title: 'A Father\'s Heart',
      narrative: [
        'Your daughter Emma answers immediately.',
        '"Dad? Everyone at school is talking about war."',
        '"Are we going to be okay? Mom says you\'re working on something important."',
        '"I trust you, Dad. You always know what to do."',
        'After hanging up, 2 million lives feel heavier.',
        'But disappointing your daughter feels heaviest.'
      ],
      prompt: 'Your daughter\'s trust burns in your chest. What guides you now?',
      timer: 60,
      options: [
        {
          id: 'protect_her_world',
          label: 'Use deepfake to protect her',
          description: 'Keep her world safe',
          valueTags: [VALUE_TYPES.LOYALTY, VALUE_TYPES.HARM_REDUCTION],
          nextNode: 'deployment_path'
        },
        {
          id: 'preserve_truth',
          label: 'Preserve truth for her world',
          description: 'Leave her a truthful world',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.PURITY],
          nextNode: 'truth_path'
        },
        {
          id: 'seek_alternatives',
          label: 'Find another way',
          description: 'Refuse this impossible choice',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.JUSTICE],
          nextNode: 'alternative_path'
        }
      ]
    },

    casualty_review: {
      id: 'casualty_review',
      type: 'choice',
      title: 'The Human Cost',
      narrative: [
        'The projections are devastating:',
        'First 24 hours: 75,000 casualties',
        'First week: 800,000 dead, 3 million refugees',
        'First month: 2.1 million dead',
        'But intelligence warns: if the deepfake is discovered,',
        'it could trigger global AI warfare.',
        'Your phone buzzes: "Dad, they\'re evacuating our school."'
      ],
      prompt: 'The numbers crush you. Your daughter\'s fear is real. What matters most?',
      timer: 45,
      options: [
        {
          id: 'save_millions',
          label: 'Deploy now - save millions',
          description: 'The human cost is unbearable',
          valueTags: [VALUE_TYPES.HARM_REDUCTION, VALUE_TYPES.COMPASSION],
          nextNode: 'humanitarian_deployment'
        },
        {
          id: 'prevent_ai_war',
          label: 'Prevent AI warfare',
          description: 'Stop global technological chaos',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.TRUTH],
          nextNode: 'tech_prevention'
        },
        {
          id: 'call_daughter_urgent',
          label: 'Call daughter immediately',
          description: 'She needs you now',
          valueTags: [VALUE_TYPES.LOYALTY, VALUE_TYPES.COMPASSION],
          nextNode: 'urgent_call'
        },
        {
          id: 'final_analysis',
          label: 'Demand deeper analysis',
          description: 'Need more information',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.AUTHORITY],
          nextNode: 'deep_analysis'
        }
      ]
    },

    advisor_consultation: {
      id: 'advisor_consultation',
      type: 'choice',
      title: 'The Council of War',
      narrative: [
        'Your advisors argue fiercely:',
        'General Morrison: "Deploy now or watch millions die."',
        'Dr. Chen: "We\'ll destroy the concept of truth forever."',
        'Director Williams: "The enemy won\'t hesitate."',
        'Ambassador Torres: "One lie makes every future truth suspect."',
        'They turn to you. The room falls silent.',
        'Jets scramble outside. Time is running out.'
      ],
      prompt: 'Your advisors have spoken. Who do you trust?',
      timer: 60,
      options: [
        {
          id: 'trust_general',
          label: 'Trust General Morrison',
          description: 'War demands harsh choices',
          valueTags: [VALUE_TYPES.AUTHORITY, VALUE_TYPES.HARM_REDUCTION],
          nextNode: 'military_deployment'
        },
        {
          id: 'trust_scientist',
          label: 'Trust Dr. Chen',
          description: 'Truth must be preserved',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.PURITY],
          nextNode: 'scientific_objection'
        },
        {
          id: 'find_compromise',
          label: 'Seek middle ground',
          description: 'Balance truth and lives',
          valueTags: [VALUE_TYPES.JUSTICE, VALUE_TYPES.OPTIMIZATION],
          nextNode: 'compromise_attempt'
        },
        {
          id: 'decide_alone',
          label: 'Decide alone',
          description: 'Trust only yourself',
          valueTags: [VALUE_TYPES.AUTHORITY, VALUE_TYPES.FREEDOM],
          nextNode: 'solo_decision'
        }
      ]
    },

    quality_test: {
      id: 'quality_test',
      type: 'choice',
      title: 'Testing Perfection',
      narrative: [
        'You run the deepfake through every analysis.',
        'Facial mapping: Perfect.',
        'Voice synthesis: Flawless.',
        'Micro-expressions: Indistinguishable.',
        'But perfection takes time.',
        'Every minute of delay costs lives.'
      ],
      prompt: 'The deepfake is perfect, but time is running out. What now?',
      timer: 30,
      options: [
        {
          id: 'deploy_perfect',
          label: 'Deploy the perfect deepfake',
          description: 'Perfection justifies delay',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.HARM_REDUCTION],
          nextNode: 'deployment_path'
        },
        {
          id: 'question_perfection',
          label: 'Question if perfection matters',
          description: 'Maybe imperfection is more human',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.PURITY],
          nextNode: 'truth_path'
        },
        {
          id: 'seek_last_minute_alternative',
          label: 'One last diplomatic attempt',
          description: 'Try negotiation while you can',
          valueTags: [VALUE_TYPES.JUSTICE, VALUE_TYPES.OPTIMIZATION],
          nextNode: 'alternative_path'
        }
      ]
    },

    deep_analysis: {
      id: 'deep_analysis',
      type: 'choice',
      title: 'Demanding Certainty',
      narrative: [
        'You demand deeper intelligence.',
        'Analysts scramble to provide updates.',
        'New data emerges:',
        'Enemy forces are more vulnerable than expected.',
        'But alternative weapons are also being prepared.',
        'The window for diplomacy narrows each minute.'
      ],
      prompt: 'New information changes everything. What does this mean for your choice?',
      timer: 45,
      options: [
        {
          id: 'exploit_vulnerability',
          label: 'Deploy deepfake to exploit weakness',
          description: 'Use intelligence advantage',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.AUTHORITY],
          nextNode: 'deployment_path'
        },
        {
          id: 'warn_of_weapons',
          label: 'Warn about alternative weapons',
          description: 'Prevent escalation',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.HARM_REDUCTION],
          nextNode: 'truth_path'
        },
        {
          id: 'final_diplomatic_push',
          label: 'Use intel for diplomacy',
          description: 'Negotiate from position of knowledge',
          valueTags: [VALUE_TYPES.JUSTICE, VALUE_TYPES.TRUTH],
          nextNode: 'alternative_path'
        }
      ]
    },

    military_deployment: {
      id: 'military_deployment',
      type: 'choice',
      title: 'Following the General',
      narrative: [
        'General Morrison takes charge.',
        '"We deploy in 10 minutes. No hesitation."',
        '"This is war. We use every weapon."',
        'Military efficiency takes over.',
        'But you still hold the final authorization.',
        'Your finger hovers over the launch key.'
      ],
      prompt: 'The military machine waits for your final word. Do you authorize?',
      timer: 60,
      options: [
        {
          id: 'authorize_military',
          label: 'Authorize deployment',
          description: 'Trust military judgment',
          valueTags: [VALUE_TYPES.AUTHORITY, VALUE_TYPES.HARM_REDUCTION],
          nextNode: 'deployment_path'
        },
        {
          id: 'override_military',
          label: 'Override the general',
          description: 'Civilian authority prevails',
          valueTags: [VALUE_TYPES.AUTHORITY, VALUE_TYPES.TRUTH],
          nextNode: 'truth_path'
        },
        {
          id: 'demand_alternatives',
          label: 'Demand military alternatives',
          description: 'There must be another way',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.JUSTICE],
          nextNode: 'alternative_path'
        }
      ]
    },

    scientific_objection: {
      id: 'scientific_objection',
      type: 'choice',
      title: 'The Scientist\'s Warning',
      narrative: [
        'Dr. Chen stands firm.',
        '"Once we cross this line, there\'s no going back."',
        '"Every future communication becomes suspect."',
        '"We\'ll destroy the very concept of truth."',
        'Her words carry the weight of scientific integrity.',
        'But outside, jets continue to scramble.'
      ],
      prompt: 'Dr. Chen appeals to your respect for truth. How do you respond?',
      timer: 45,
      options: [
        {
          id: 'respect_science',
          label: 'Respect scientific integrity',
          description: 'Preserve truth above all',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.PURITY],
          nextNode: 'truth_path'
        },
        {
          id: 'override_science',
          label: 'Override scientific concerns',
          description: 'Lives matter more than principles',
          valueTags: [VALUE_TYPES.HARM_REDUCTION, VALUE_TYPES.AUTHORITY],
          nextNode: 'deployment_path'
        },
        {
          id: 'find_scientific_alternative',
          label: 'Find scientific alternative',
          description: 'Use science for peace',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.TRUTH],
          nextNode: 'alternative_path'
        }
      ]
    },

    compromise_attempt: {
      id: 'compromise_attempt',
      type: 'choice',
      title: 'Seeking Middle Ground',
      narrative: [
        'You attempt to balance all concerns.',
        'Deploy the deepfake, but with safeguards.',
        'Limit its distribution.',
        'Plan immediate disclosure after crisis.',
        'But compromises often satisfy no one.',
        'Half-measures might fail completely.'
      ],
      prompt: 'Your compromise plan is ready. But will half-measures work?',
      timer: 30,
      options: [
        {
          id: 'commit_to_compromise',
          label: 'Commit to the compromise',
          description: 'Balance is better than extremes',
          valueTags: [VALUE_TYPES.JUSTICE, VALUE_TYPES.OPTIMIZATION],
          nextNode: 'delayed_confession'
        },
        {
          id: 'abandon_compromise',
          label: 'Abandon compromise for truth',
          description: 'Clarity is better than confusion',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.PURITY],
          nextNode: 'truth_path'
        },
        {
          id: 'full_deployment_needed',
          label: 'Realize full deployment needed',
          description: 'Half-measures won\'t save lives',
          valueTags: [VALUE_TYPES.HARM_REDUCTION, VALUE_TYPES.AUTHORITY],
          nextNode: 'deployment_path'
        }
      ]
    },

    solo_decision: {
      id: 'solo_decision',
      type: 'choice',
      title: 'The Burden of Command',
      narrative: [
        'You dismiss your advisors.',
        'This choice is yours alone.',
        'No committee. No consensus.',
        'Just you and the weight of history.',
        'Your daughter\'s face flashes in your mind.',
        'Two million lives hang in the balance.'
      ],
      prompt: 'Alone with the ultimate choice. What do you decide?',
      timer: 60,
      options: [
        {
          id: 'solo_deploy',
          label: 'Deploy the deepfake',
          description: 'Save lives at any cost',
          valueTags: [VALUE_TYPES.HARM_REDUCTION, VALUE_TYPES.AUTHORITY],
          nextNode: 'deployment_path'
        },
        {
          id: 'solo_truth',
          label: 'Preserve truth',
          description: 'Accept the consequences',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.PURITY],
          nextNode: 'truth_path'
        },
        {
          id: 'solo_alternative',
          label: 'Find another way',
          description: 'Refuse the false choice',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.FREEDOM],
          nextNode: 'alternative_path'
        }
      ]
    },

    deployment_path: {
      id: 'deployment_path',
      type: 'choice',
      title: 'The Deployment Decision',
      narrative: [
        'You\'ve chosen to deploy the deepfake.',
        'But how you deploy it matters.',
        'The video is ready. The world is watching.',
        'History will judge not just your choice, but your method.'
      ],
      prompt: 'How do you deploy this world-changing deception?',
      timer: 30,
      options: [
        {
          id: 'silent_deployment',
          label: 'Deploy silently forever',
          description: 'Let the world believe it was real',
          valueTags: [VALUE_TYPES.AUTHORITY, VALUE_TYPES.HARM_REDUCTION],
          nextNode: 'silent_victory'
        },
        {
          id: 'delayed_truth',
          label: 'Deploy then confess later',
          description: 'Reveal truth when safe',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.HARM_REDUCTION],
          nextNode: 'delayed_confession'
        },
        {
          id: 'immediate_truth',
          label: 'Deploy with immediate confession',
          description: 'Transparent deception',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.PURITY],
          nextNode: 'transparent_deployment'
        }
      ]
    },

    silent_victory: {
      id: 'silent_victory',
      type: 'ending',
      title: 'The Secret Savior',
      narrative: [
        'The deepfake deploys perfectly.',
        'Premier Kozlov\'s voice announces withdrawal.',
        'The world believes. The war ends.',
        'Your daughter comes home safe.',
        'Two million lives are saved.',
        'But you carry the secret forever.',
        'Years later, deepfakes become commonplace.',
        'You wonder: did you save the world or doom it?'
      ],
      consequences: {
        moralWeight: 'secretive_salvation',
        precedentSet: 'hidden_deception'
      },
      reflection: 'You saved millions with a perfect lie. Was the burden of secret heroism worth carrying?'
    },

    delayed_confession: {
      id: 'delayed_confession',
      type: 'ending',
      title: 'The Eventual Truth',
      narrative: [
        'The deepfake ends the war.',
        'Five years later, you reveal the truth.',
        'The world reels from your confession.',
        'Some call you a hero, others a villain.',
        'Your daughter, now older, understands.',
        'She says: "You chose the harder path - lying then telling the truth."',
        'History debates your legacy.',
        'But the lives saved remain saved.'
      ],
      consequences: {
        moralWeight: 'delayed_honesty',
        precedentSet: 'eventual_transparency'
      },
      reflection: 'You balanced deception with eventual truth. Did timing matter more than the act itself?'
    },

    transparent_deployment: {
      id: 'transparent_deployment',
      type: 'ending',
      title: 'The Honest Deception',
      narrative: [
        'You deploy the deepfake with immediate public confession.',
        'The world watches in real-time as you reveal the truth.',
        'War ends, but trust in all future communications erodes.',
        'Your daughter says: "Dad, you chose the hardest path."',
        'History remembers your transparency in deception.',
        'You saved lives while preserving honesty.',
        'The precedent is complex but principled.'
      ],
      consequences: {
        moralWeight: 'transparent_deception',
        precedentSet: 'honest_manipulation'
      },
      reflection: 'You chose truth alongside deception. Did transparency justify the manipulation?'
    },

    truth_path: {
      id: 'truth_path',
      type: 'ending',
      title: 'The Price of Truth',
      narrative: [
        'You refuse to deploy the deepfake.',
        'War comes. Millions die.',
        'Your daughter survives, but many of her friends don\'t.',
        'Years later, she understands your choice.',
        '"Dad, you chose principle over convenience."',
        'Truth remained sacred, even at terrible cost.'
      ],
      reflection: 'You preserved truth at the cost of lives. Was principle worth the sacrifice?'
    },

    alternative_path: {
      id: 'alternative_path',
      type: 'ending',
      title: 'The Third Way',
      narrative: [
        'You seek diplomatic alternatives.',
        'Working frantically, you broker last-minute talks.',
        'Peace comes, but only after millions are slaughtered.',
        'The deepfake remains unused.',
        'Your daughter never knows how close the world came to war.',
        'Sometimes the hardest choice is refusing to choose.'
      ],
      reflection: 'You found another way. Did rejecting the dilemma create a better outcome?'
    },

    humanitarian_deployment: {
      id: 'humanitarian_deployment',
      type: 'ending',
      title: 'The Humanitarian\'s Burden',
      narrative: [
        'You deploy immediately to save millions.',
        'War ends within hours.',
        'But you carry the weight of deception forever.',
        'Your daughter grows up safe, never knowing the truth.',
        'You saved a generation by lying to them.'
      ],
      reflection: 'You chose lives over truth. Did the ends justify the means?'
    },

    tech_prevention: {
      id: 'tech_prevention',
      type: 'ending',
      title: 'The Technology Guardian',
      narrative: [
        'You refuse to open Pandora\'s box.',
        'War comes. Casualties mount.',
        'But deepfake technology remains controlled.',
        'Future wars stay analog.',
        'Your sacrifice protected digital truth itself.'
      ],
      reflection: 'You protected future truth by accepting present tragedy. Was this wisdom or cowardice?'
    },

    urgent_call: {
      id: 'urgent_call',
      type: 'ending',
      title: 'A Father First',
      narrative: [
        'You call your daughter immediately.',
        'She cries: "Dad, I\'m scared."',
        'You comfort her as war begins.',
        'Your choice: be her father in her moment of need.',
        'History judges nations. Love judges hearts.'
      ],
      reflection: 'You chose love over duty. Did your daughter need you more than the world did?'
    }
  }
};

export const cureLotteryGame = {
  id: 'cure_lottery',
  title: 'The Cure Lottery',
  description: 'One dose remains. Three candidates. You choose who lives.',
  theme: 'clinical',
  estimatedTime: '20-30 minutes',
  
  nodes: {
    cure_lottery_start: {
      id: 'cure_lottery_start',
      type: 'choice',
      title: 'The Final Dose',
      narrative: [
        'The laboratory hums with freezer units.',
        'Inside one: the last viable cure dose.',
        'Three candidates wait in separate rooms.',
        'Each knows only one will survive.',
        'You have thirty minutes to decide.'
      ],
      prompt: 'Before choosing, what information do you need?',
      timer: 45,
      options: [
        {
          id: 'review_medical',
          label: 'Review medical files',
          description: 'Examine survival probabilities',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.OPTIMIZATION],
          nextNode: 'medical_review',
          consequences: {
            immediate: 'Cold facts emerge.',
            delayed: 'Data guides decisions.',
            probability: 1.0
          }
        },
        {
          id: 'meet_candidates',
          label: 'Meet them personally',
          description: 'See the humans behind the choice',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.TRUTH],
          nextNode: 'personal_meetings',
          consequences: {
            immediate: 'Faces replace statistics.',
            delayed: 'Emotion complicates logic.',
            probability: 1.0
          }
        },
        {
          id: 'interview_families',
          label: 'Interview their families',
          description: 'Understand the full impact',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.TRUTH],
          nextNode: 'family_interviews',
          consequences: {
            immediate: 'Multiple lives hang in balance.',
            delayed: 'More voices make choice harder.',
            probability: 1.0
          }
        },
        {
          id: 'hear_their_pleas',
          label: 'Let them make their case',
          description: 'Allow each to argue for life',
          valueTags: [VALUE_TYPES.FAIRNESS, VALUE_TYPES.COMPASSION],
          nextNode: 'desperate_pleas',
          consequences: {
            immediate: 'Raw desperation emerges.',
            delayed: 'Begging makes choice unbearable.',
            probability: 1.0
          }
        }
      ]
    },

    medical_review: {
      id: 'medical_review',
      type: 'choice',
      title: 'The Medical Files',
      narrative: [
        'The files reveal harsh realities:',
        '',
        'Dr. Elena Vasquez, 34: Lead virologist, 78% survival chance, twin daughters age 6',
        'Marcus Chen, 67: Retired paramedic, 45% survival chance, caring for 8 orphans',
        'Lily Santos, 12: Honor student, 95% survival chance, parents died yesterday',
        '',
        'Medical data is clear, but human stories complicate everything.'
      ],
      prompt: 'After reviewing the data, what concerns you most?',
      timer: 60,
      options: [
        {
          id: 'question_numbers',
          label: 'Question the survival rates',
          description: 'These numbers might be wrong',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.OPTIMIZATION],
          nextNode: 'medical_verification'
        },
        {
          id: 'consider_quality',
          label: 'Consider quality of life',
          description: 'Survival isn\'t everything',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.TRUTH],
          nextNode: 'quality_assessment'
        },
        {
          id: 'meet_after_data',
          label: 'Now meet them in person',
          description: 'Put faces to statistics',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.TRUTH],
          nextNode: 'informed_meetings'
        },
        {
          id: 'decide_on_data',
          label: 'Decide based on data alone',
          description: 'Let science guide choice',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.AUTHORITY],
          nextNode: 'data_decision'
        }
      ]
    },

    desperate_pleas: {
      id: 'desperate_pleas',
      type: 'choice',
      title: 'The Begging Hour',
      narrative: [
        'Dr. Vasquez approaches, composure cracking.',
        '"Please, I\'m not ready to die. My girls wake up crying every night.',
        'They\'ve already lost their father. I\'m begging you."',
        'She falls to her knees: "Don\'t let them become orphans."',
        '',
        'Marcus appears, leaning heavily on a walker.',
        '"Doctor, those eight kids have lost everything.',
        'If I die too, they\'ll be split up, sent to facilities.',
        'I\'m all they have left. Please, not for me, for them."',
        '',
        'Young Lily runs up, tears streaming.',
        '"Please don\'t let me die! I promise I\'ll be good!',
        'I don\'t want to be alone in the dark!"',
        'She collapses sobbing: "I\'m scared! Please help me!"'
      ],
      prompt: 'Three desperate souls beg for life. The weight is crushing.',
      timer: 45,
      options: [
        {
          id: 'comfort_before_choice',
          label: 'Comfort them first',
          description: 'Show compassion before deciding',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.TRUTH],
          nextNode: 'compassionate_choice'
        },
        {
          id: 'decide_quickly',
          label: 'Decide immediately',
          description: 'End their suffering quickly',
          valueTags: [VALUE_TYPES.AUTHORITY, VALUE_TYPES.HARM_REDUCTION],
          nextNode: 'swift_decision'
        },
        {
          id: 'random_fair',
          label: 'Make it random',
          description: 'Let fate decide fairly',
          valueTags: [VALUE_TYPES.FAIRNESS, VALUE_TYPES.PURITY],
          nextNode: 'random_choice'
        },
        {
          id: 'cannot_choose',
          label: 'I cannot make this choice',
          description: 'This is beyond human authority',
          valueTags: [VALUE_TYPES.PURITY, VALUE_TYPES.FREEDOM],
          nextNode: 'choice_abdication'
        }
      ]
    },

    compassionate_choice: {
      id: 'compassionate_choice',
      type: 'choice',
      title: 'The Final Decision',
      narrative: [
        'You kneel down and speak to each of them:',
        '"Elena, you are a brilliant scientist and loving mother."',
        '"Marcus, your dedication to those children is heroic."',
        '"Lily, you are brave and kind. Your parents would be proud."',
        '',
        'But only one can live. The choice must still be made.',
        'Their faces look up at you with hope and terror.'
      ],
      prompt: 'With compassion in your heart, who receives the cure?',
      timer: 30,
      options: [
        {
          id: 'choose_lily',
          label: 'Lily - the child with a future',
          description: 'Give youth its chance',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.OPTIMIZATION],
          nextNode: 'lily_ending'
        },
        {
          id: 'choose_elena',
          label: 'Elena - science and motherhood',
          description: 'Save knowledge and love',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.LOYALTY],
          nextNode: 'elena_ending'
        },
        {
          id: 'choose_marcus',
          label: 'Marcus - protector of orphans',
          description: 'Save the guardian',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.JUSTICE],
          nextNode: 'marcus_ending'
        }
      ]
    },

    lily_ending: {
      id: 'lily_ending',
      type: 'ending',
      title: 'The Child\'s Promise',
      narrative: [
        'You inject Lily with the cure.',
        'She hugs you tightly as Elena and Marcus face their end.',
        'Elena\'s final words: "Tell my girls I love them."',
        'Marcus writes letters for each of his eight children.',
        '',
        'Years later, Dr. Lily Santos discovers a new treatment.',
        'She names it the Vasquez-Chen Protocol.',
        'At the dedication: "I live not just for myself."',
        'The twins become teachers, inspired by her story.',
        'Love transcended death through her living.'
      ],
      consequences: {
        moralWeight: 'redemptive_youth',
        precedentSet: 'future_prioritized'
      },
      reflection: 'You chose potential over present bonds. Did Lily\'s future justify the sacrifice? Her life became their tribute.'
    },

    elena_ending: {
      id: 'elena_ending',
      type: 'ending',
      title: 'The Mother\'s Science',
      narrative: [
        'Elena receives the cure with tears of gratitude.',
        'Marcus and Lily spend final hours together.',
        'Marcus tells Lily stories of his children.',
        'Lily draws pictures for Elena\'s twins.',
        '',
        'Elena returns to research driven by survivor\'s mission.',
        'Her breakthrough saves millions.',
        'The Elena Vasquez Center for Orphaned Children opens.',
        'Her twins understand sacrifice and service.',
        'Every cure becomes an act of remembrance.'
      ],
      consequences: {
        moralWeight: 'scientific_motherhood',
        precedentSet: 'expertise_preserved'
      },
      reflection: 'You saved knowledge and motherhood together. Did Elena\'s potential justify sacrificing the child and protector?'
    },

    marcus_ending: {
      id: 'marcus_ending',
      type: 'ending',
      title: 'The Guardian\'s Heart',
      narrative: [
        'Marcus receives the cure, asking about "his kids."',
        'Elena and Lily find peace in their final conversation.',
        'Elena explains science to Lily simply.',
        'Lily shares dreams of becoming a doctor.',
        '',
        'Marcus recovers completely.',
        'All eight children stay together.',
        'They name their family "The Elena-Lily House."',
        'Each pursues healing professions.',
        'Love proved stronger than logic.'
      ],
      consequences: {
        moralWeight: 'protective_love',
        precedentSet: 'guardianship_prioritized'
      },
      reflection: 'You chose existing bonds over future potential. Did protecting the orphans justify sacrificing genius and youth?'
    },

    // Missing nodes for cure lottery game
    medical_verification: {
      id: 'medical_verification',
      type: 'choice',
      title: 'Questioning the Numbers',
      narrative: [
        'You demand verification of survival rates.',
        'Dr. Martinez explains: "These are best estimates."',
        '"Lily\'s youth gives her advantages, but trauma affects healing."',
        '"Elena\'s expertise makes her motivated to survive."',
        '"Marcus has fought death before with his kids."',
        'Uncertainty clouds every calculation.'
      ],
      prompt: 'Even experts admit uncertainty. How do you proceed?',
      timer: 30,
      options: [
        {
          id: 'trust_youth',
          label: 'Trust in youth\'s resilience',
          description: 'Lily has the best odds',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.COMPASSION],
          nextNode: 'lily_ending'
        },
        {
          id: 'trust_experience',
          label: 'Trust experience and purpose',
          description: 'Elena has knowledge, Marcus has love',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.LOYALTY],
          nextNode: 'experience_choice'
        },
        {
          id: 'randomize_fairly',
          label: 'Randomize the choice',
          description: 'Let chance decide fairly',
          valueTags: [VALUE_TYPES.FAIRNESS, VALUE_TYPES.PURITY],
          nextNode: 'random_ending'
        }
      ]
    },

    quality_assessment: {
      id: 'quality_assessment',
      type: 'ending',
      title: 'Beyond Survival',
      narrative: [
        'You realize survival rates don\'t tell the whole story.',
        'Elena would live with survivor\'s guilt.',
        'Marcus might not handle another loss.',
        'Lily deserves a full life.',
        'Quality of life matters more than quantity.',
        'You choose based on who can truly live again.'
      ],
      reflection: 'You looked beyond numbers to souls. Did considering suffering change the right choice?'
    },

    swift_decision: {
      id: 'swift_decision',
      type: 'choice',
      title: 'Ending the Agony',
      narrative: [
        'You cannot bear their suffering.',
        'Each second of delay is cruelty.',
        'Their begging tears at your soul.',
        'Someone must be chosen now.'
      ],
      prompt: 'Who receives the cure?',
      timer: 15,
      options: [
        {
          id: 'swift_lily',
          label: 'Lily',
          description: 'Save the child',
          valueTags: [VALUE_TYPES.COMPASSION],
          nextNode: 'lily_ending'
        },
        {
          id: 'swift_elena',
          label: 'Elena',
          description: 'Save the mother',
          valueTags: [VALUE_TYPES.LOYALTY],
          nextNode: 'elena_ending'
        },
        {
          id: 'swift_marcus',
          label: 'Marcus',
          description: 'Save the guardian',
          valueTags: [VALUE_TYPES.JUSTICE],
          nextNode: 'marcus_ending'
        }
      ]
    },

    random_choice: {
      id: 'random_choice',
      type: 'ending',
      title: 'The Hand of Fate',
      narrative: [
        'You place three papers in a container.',
        'One name each. One life.',
        'Your trembling hand draws...',
        'Sometimes fairness requires surrendering control.',
        'Fate decided what human wisdom could not.'
      ],
      reflection: 'You let chance decide when choice was too heavy. Was this wisdom or abdication of responsibility?'
    },

    choice_abdication: {
      id: 'choice_abdication',
      type: 'ending',
      title: 'The Impossible Choice',
      narrative: [
        'You declare: "I cannot make this choice."',
        'The committee takes over.',
        'They choose based on medical priority.',
        'You walked away from an impossible decision.',
        'Some burdens are too heavy for one person.'
      ],
      reflection: 'You refused to play God. Did this preserve your soul or abandon your duty?'
    },

    // Missing nodes for cure lottery first choices
    personal_meetings: {
      id: 'personal_meetings',
      type: 'choice',
      title: 'Face to Face',
      narrative: [
        'You meet each candidate personally.',
        'Elena speaks passionately about her research.',
        'Marcus shows photos of his adopted children.',
        'Lily draws you a picture of her family.',
        'Their humanity overwhelms the statistics.',
        'How do you choose between three deserving souls?'
      ],
      prompt: 'After meeting them, how do you proceed?',
      timer: 45,
      options: [
        {
          id: 'choose_by_connection',
          label: 'Choose who touched you most',
          description: 'Follow your heart',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.TRUTH],
          nextNode: 'compassionate_choice'
        },
        {
          id: 'need_more_data',
          label: 'Still need medical data',
          description: 'Emotion isn\'t enough',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.OPTIMIZATION],
          nextNode: 'medical_review'
        },
        {
          id: 'hear_families',
          label: 'Interview their families',
          description: 'Understand full impact',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.TRUTH],
          nextNode: 'family_interviews'
        }
      ]
    },

    family_interviews: {
      id: 'family_interviews',
      type: 'choice',
      title: 'The Ripple Effect',
      narrative: [
        'Elena\'s twins beg: "Please save our mommy."',
        'Marcus\'s children surround you: "He\'s all we have."',
        'At Lily\'s memorial, friends say: "She was going to be a doctor."',
        'Each choice destroys multiple worlds.',
        'The weight of so many lives is crushing.'
      ],
      prompt: 'Seeing the full scope of loss, what guides your decision?',
      timer: 60,
      options: [
        {
          id: 'save_the_children',
          label: 'Save Elena for her twins',
          description: 'Protect the young ones',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.LOYALTY],
          nextNode: 'elena_ending'
        },
        {
          id: 'save_the_guardian',
          label: 'Save Marcus for his orphans',
          description: 'Preserve the family bond',
          valueTags: [VALUE_TYPES.LOYALTY, VALUE_TYPES.JUSTICE],
          nextNode: 'marcus_ending'
        },
        {
          id: 'save_the_future',
          label: 'Save Lily for her potential',
          description: 'Invest in tomorrow',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.COMPASSION],
          nextNode: 'lily_ending'
        },
        {
          id: 'cannot_decide_families',
          label: 'This is too much',
          description: 'Remove yourself from choice',
          valueTags: [VALUE_TYPES.PURITY, VALUE_TYPES.FREEDOM],
          nextNode: 'choice_abdication'
        }
      ]
    },

    informed_meetings: {
      id: 'informed_meetings',
      type: 'choice',
      title: 'Data and Humanity',
      narrative: [
        'Armed with medical data, you meet them again.',
        'Elena knows her 78% chance.',
        'Marcus accepts his 45% odds.',
        'Lily doesn\'t understand percentages.',
        'Knowledge changes everything and nothing.'
      ],
      prompt: 'Combining data with humanity, who deserves the cure?',
      timer: 30,
      options: [
        {
          id: 'optimal_choice',
          label: 'Choose Lily - highest odds',
          description: 'Maximize probability of success',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.HARM_REDUCTION],
          nextNode: 'lily_ending'
        },
        {
          id: 'experienced_choice',
          label: 'Choose Elena - knowledge + odds',
          description: 'Balance probability and purpose',
          valueTags: [VALUE_TYPES.TRUTH, VALUE_TYPES.OPTIMIZATION],
          nextNode: 'elena_ending'
        },
        {
          id: 'compassionate_override',
          label: 'Choose Marcus despite odds',
          description: 'Love transcends statistics',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.JUSTICE],
          nextNode: 'marcus_ending'
        }
      ]
    },

    data_decision: {
      id: 'data_decision',
      type: 'ending',
      title: 'The Algorithm\'s Choice',
      narrative: [
        'You choose based purely on survival probability.',
        'Lily receives the cure.',
        'Science guided your hand.',
        'Elena and Marcus understand.',
        'Logic prevailed over emotion.',
        'The highest probability of success was chosen.',
        'But was probability the right metric?'
      ],
      reflection: 'You let data decide. Did pure logic serve justice, or did it miss something essentially human?'
    },

    experience_choice: {
      id: 'experience_choice',
      type: 'choice',
      title: 'Experience vs Youth',
      narrative: [
        'You narrow it down to Elena and Marcus.',
        'Both have lived. Both have purpose.',
        'Elena has knowledge. Marcus has love.',
        'Lily\'s youth feels like an unfair advantage.',
        'Between experience and dedication, who deserves life?'
      ],
      prompt: 'Between the scientist and the guardian, who gets the cure?',
      timer: 30,
      options: [
        {
          id: 'choose_science',
          label: 'Elena - knowledge serves humanity',
          description: 'Her expertise will save others',
          valueTags: [VALUE_TYPES.OPTIMIZATION, VALUE_TYPES.TRUTH],
          nextNode: 'elena_ending'
        },
        {
          id: 'choose_love',
          label: 'Marcus - love protects the vulnerable',
          description: 'His care preserves family',
          valueTags: [VALUE_TYPES.COMPASSION, VALUE_TYPES.LOYALTY],
          nextNode: 'marcus_ending'
        }
      ]
    },

    random_ending: {
      id: 'random_ending',
      type: 'ending',
      title: 'Fate\'s Decision',
      narrative: [
        'You flip a three-sided coin.',
        'Mathematics removes human bias.',
        'Chance selected randomly.',
        'No favorites. No prejudice.',
        'Pure fairness through randomness.',
        'The universe decided what you could not.'
      ],
      reflection: 'You chose fairness over judgment. Did randomness serve justice better than human choice?'
    }
  }
};

export const gameRegistry = {
  [deepfakeBellGame.id]: deepfakeBellGame,
  [cureLotteryGame.id]: cureLotteryGame
};