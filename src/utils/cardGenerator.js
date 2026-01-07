/**
 * Generate Adaptive Card JSON in Cisco dCloud style.
 */

// Helper function to process markdown and convert literal \n to actual line breaks
function processMarkdown(text) {
  if (!text) return text;
  // Replace literal \n with actual newline character
  return text.replace(/\\n/g, '\n');
}

export function generateAdaptiveCard(cardData) {
  const card = {
    type: 'AdaptiveCard',
    version: '1.3',
    '$schema': 'http://adaptivecards.io/schemas/adaptive-card.json',
    body: []
  };

  // Add banner image if provided
  if (cardData.bannerImageUrl) {
    card.body.push({
      type: 'Image',
      url: cardData.bannerImageUrl
    });
  }

  // Main container
  const mainContainer = {
    type: 'Container',
    items: []
  };

  // Add headline
  if (cardData.headline) {
    mainContainer.items.push({
      type: 'TextBlock',
      text: processMarkdown(cardData.headline),
      wrap: true,
      horizontalAlignment: 'Center',
      weight: 'Bolder'
    });
  }

  // Add introduction
  if (cardData.introduction) {
    mainContainer.items.push({
      type: 'TextBlock',
      text: processMarkdown(cardData.introduction),
      wrap: true
    });
  }

  // Add Solution Demos section
  if (cardData.solutionDemos?.length > 0) {
    const validSolutionDemos = cardData.solutionDemos.filter(d => d.name && d.link);
    
    if (validSolutionDemos.length > 0) {
      // Section header container
      const solutionContainer = {
        type: 'Container',
        items: [
          {
            type: 'TextBlock',
            text: 'dCloud Solution Demo',
            wrap: true,
            weight: 'Bolder',
            color: 'Accent'
          }
        ]
      };

      // Add each solution demo with button
      validSolutionDemos.forEach((demo, index) => {
        const demoItem = {
          type: 'ColumnSet',
          columns: [
            {
              type: 'Column',
              width: 'stretch',
              items: [
                {
                  type: 'TextBlock',
                  text: processMarkdown(demo.name),
                  wrap: true
                }
              ]
            },
            {
              type: 'Column',
              width: 'auto',
              items: [
                {
                  type: 'ActionSet',
                  actions: [
                    {
                      type: 'Action.OpenUrl',
                      title: 'Demo',
                      url: demo.link
                    }
                  ]
                }
              ]
            }
          ]
        };

        // First solution demo goes inside the solution container
        if (index === 0) {
          solutionContainer.items.push(demoItem);
        } else {
          // Subsequent demos are separate ColumnSets
          mainContainer.items.push(solutionContainer);
          card.body.push(mainContainer);
          card.body.push(demoItem);
          return; // Exit to prevent duplicate additions
        }
      });

      // Add the solution container to main container
      mainContainer.items.push(solutionContainer);

      // Add remaining solution demos as separate ColumnSets
      if (validSolutionDemos.length > 1) {
        for (let i = 1; i < validSolutionDemos.length; i++) {
          card.body.push(mainContainer);
          card.body.push({
            type: 'ColumnSet',
            columns: [
              {
                type: 'Column',
                width: 'stretch',
              items: [
                {
                  type: 'TextBlock',
                  text: processMarkdown(validSolutionDemos[i].name),
                  wrap: true
                }
              ]
              },
              {
                type: 'Column',
                width: 'auto',
                items: [
                  {
                    type: 'ActionSet',
                    actions: [
                      {
                        type: 'Action.OpenUrl',
                        title: 'Demo',
                        url: validSolutionDemos[i].link
                      }
                    ]
                  }
                ]
              }
            ]
          });
        }
      }
    }
  }

  // Only add main container if we haven't already
  if (card.body.length === 0 || card.body[card.body.length - 1] !== mainContainer) {
    card.body.push(mainContainer);
  }

  // Add Essential Demos section
  if (cardData.essentialDemos?.length > 0) {
    const validEssentialDemos = cardData.essentialDemos.filter(d => d.name && d.link);
    
    if (validEssentialDemos.length > 0) {
      // Section header container
      const essentialContainer = {
        type: 'Container',
        items: [
          {
            type: 'TextBlock',
            text: 'dCloud Essentials Demo',
            wrap: true,
            horizontalAlignment: 'Left',
            weight: 'Bolder',
            color: 'Accent'
          }
        ]
      };

      // Add first essential demo with header
      if (validEssentialDemos.length > 0) {
        essentialContainer.items.push({
          type: 'ColumnSet',
          columns: [
            {
              type: 'Column',
              width: 'stretch',
              items: [
                {
                  type: 'TextBlock',
                  text: processMarkdown(validEssentialDemos[0].name),
                  wrap: true,
                  horizontalAlignment: 'Left'
                }
              ]
            },
            {
              type: 'Column',
              width: 'auto',
              items: [
                {
                  type: 'ActionSet',
                  actions: [
                    {
                      type: 'Action.OpenUrl',
                      title: 'Demo',
                      url: validEssentialDemos[0].link
                    }
                  ]
                }
              ]
            }
          ]
        });

        card.body.push(essentialContainer);
      }

      // Add remaining essential demos as separate ColumnSets
      for (let i = 1; i < validEssentialDemos.length; i++) {
        card.body.push({
          type: 'ColumnSet',
          columns: [
            {
              type: 'Column',
              width: 'stretch',
            items: [
              {
                type: 'TextBlock',
                text: processMarkdown(validEssentialDemos[i].name),
                wrap: true
              }
            ]
            },
            {
              type: 'Column',
              width: 'auto',
              items: [
                {
                  type: 'ActionSet',
                  actions: [
                    {
                      type: 'Action.OpenUrl',
                      title: 'Demo',
                      url: validEssentialDemos[i].link
                    }
                  ]
                }
              ]
            }
          ]
        });
      }
    }
  }

  return card;
}

