export const challenges = [
  {
    id: 1,
    title: 'Print Hello World',
    description: 'Arrange the code blocks correctly.',
    correctOrder: [
      '#include <stdio.h>',
      'int main() {',
      'printf("Hello World");',
      'return 0;',
      '}'
    ],
    blocks: [
      'printf("Hello World");',
      '#include <stdio.h>',
      'return 0;',
      '}',
      'int main() {'
    ],
    output: 'Hello World'
  },
{
    id: 2,
    title: 'Print Number',
    description: 'Display a number using printf.',
    correctOrder: [
      '#include <stdio.h>',
      'int main() {',
      'printf("10");',
      'return 0;',
      '}'
    ],
    blocks: [
      'return 0;',
      'printf("10");',
      '}',
      '#include <stdio.h>',
      'int main() {'
    ],
    output: '10'
  }
];
