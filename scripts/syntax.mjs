// TextMate scopes are the fallback when a language service is absent.
export function syntax(p) {
  const rule = (name, scopes, foreground, fontStyle) => ({
    name, scope: Array.isArray(scopes) ? scopes : scopes.split(' '), settings: { foreground, fontStyle }
  });

  const tokenColors = [
    rule('Comments', 'comment punctuation.definition.comment', p.comment, 'italic'),
    rule('Documentation tags', 'storage.type.class.jsdoc entity.name.tag.documentation keyword.other.documentation', p.fn),
    rule('Names', 'variable variable.other.readwrite meta.definition.variable', p.variable),
    rule('Parameters', 'variable.parameter variable.other.parameter', p.parameter),
    rule('Members', 'variable.other.property variable.other.member variable.other.object.property variable.other.field entity.name.field support.variable.property', p.property),
    rule('Types', 'entity.name.type entity.name.class entity.name.namespace entity.other.inherited-class support.type support.class support.other.namespace storage.type.primitive storage.type.built-in storage.type.numeric', p.typeName),
    rule('Functions', 'entity.name.function entity.name.method support.function variable.function meta.function-call.generic', p.fn),
    rule('Function definitions', 'entity.name.function.definition', p.fn, 'bold'),
    rule('Keywords', 'keyword storage.type storage.modifier variable.language keyword.control.directive', p.keyword, 'bold'),
    rule('C and C++ types', 'storage.type.built-in.primitive.cpp storage.type.built-in.primitive.c storage.type.built-in.primitive.cuda-cpp storage.type.c storage.type.cpp storage.type.primitive.java support.type.primitive', p.typeName),
    rule('Directives', 'entity.name.function.preprocessor entity.name.function.macro entity.name.macro meta.preprocessor.keyword', p.keyword),
    rule('Operators', 'keyword.operator punctuation.separator.key-value', p.operator, ''),
    rule('Word operators', 'keyword.operator.new keyword.operator.delete keyword.operator.logical.python keyword.operator.expression', p.keyword, 'bold'),
    rule('Delimiters', 'punctuation.separator punctuation.terminator punctuation.section punctuation.accessor meta.brace', p.punctuation),
    rule('Numbers and constants', 'constant.numeric constant.language constant.other variable.other.constant variable.other.enummember support.constant', p.constant),
    rule('Text', 'string punctuation.definition.string string.quoted.double.include string.quoted.other.lt-gt.include', p.string),
    rule('Escapes and interpolation', 'constant.character.escape constant.character.format.placeholder punctuation.section.embedded punctuation.definition.template-expression', p.escape, 'bold'),
    rule('Embedded code', ['meta.embedded', 'source.groovy.embedded', 'string.interpolated variable'], p.variable),
    rule('Regular expressions', 'string.regexp constant.other.character-class.regexp', p.property),
    rule('Decorators', 'meta.decorator entity.name.function.decorator punctuation.definition.annotation storage.type.annotation', p.constant),
    rule('Labels', 'entity.name.label variable.other.label', p.typeName),
    rule('Tags', 'entity.name.tag punctuation.definition.tag support.class.component', p.keyword),
    rule('Attributes', 'entity.other.attribute-name', p.fn),
    rule('CSS properties', 'support.type.property-name support.type.vendored.property-name', p.typeName),
    rule('CSS values', 'support.constant.property-value constant.other.color keyword.other.unit', p.constant),
    rule('Object keys', 'support.type.property-name.json support.type.property-name.jsonc meta.object-literal.key string.unquoted.plain.out.yaml entity.name.tag.yaml', p.fn),
    rule('JSON strings', ['meta.structure.dictionary.value.json string.quoted.double.json', 'meta.structure.array.json string.quoted.double.json'], p.string),
    rule('Headings', 'markup.heading entity.name.section', p.fn, 'bold'),
    rule('Inline code', 'markup.inline.raw markup.fenced_code.block punctuation.definition.raw', p.string),
    rule('Block quotes', 'markup.quote punctuation.definition.blockquote', p.comment, 'italic'),
    rule('Links', 'markup.underline.link markup.underline.link.image', p.typeName, 'underline'),
    rule('List markers', 'punctuation.definition.list.begin', p.keyword, 'bold'),
    rule('Emphasis', 'markup.italic', undefined, 'italic'),
    rule('Strong', 'markup.bold', undefined, 'bold'),
    rule('Strikethrough', 'markup.strikethrough', undefined, 'strikethrough'),
    rule('Insertions', 'markup.inserted', p.good),
    rule('Changes', 'markup.changed meta.diff.range', p.info),
    rule('Removals and errors', 'markup.deleted invalid.illegal message.error token.error-token', p.bad),
    rule('Deprecated', 'invalid.deprecated', p.bad, 'strikethrough'),
    rule('Warnings', 'token.warn-token', p.warn),
    rule('Information', 'token.info-token', p.info)
  ];

  const semanticTokenColors = {};
  function semantic(selectors, color) {
    for (const selector of selectors.split(' ')) semanticTokenColors[selector] = color;
  }
  semantic('namespace type class interface struct enum typeParameter concept', p.typeName);
  semantic('function method memberFunction', p.fn);
  semantic('function.declaration method.declaration function.definition method.definition', { foreground: p.fn, bold: true });
  semantic('property field', p.property);
  semantic('parameter', p.parameter);
  semantic('variable', p.variable);
  semantic('enumMember number variable.readonly property.readonly decorator', p.constant);
  semantic('operator', p.operator);
  semantic('keyword modifier macro', { foreground: p.keyword, bold: true });
  semantic('string', p.string);
  semantic('regexp', p.property);
  semantic('comment', { foreground: p.comment, italic: true });
  semantic('*.deprecated', { strikethrough: true });

  return { tokenColors, semanticHighlighting: true, semanticTokenColors };
}
