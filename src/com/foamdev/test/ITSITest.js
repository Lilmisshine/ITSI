foam.CLASS({
  package: 'com.foamdev.test',
  name: 'ITSITest',
  extends: 'foam.core.test.Test',

  javaImports: [
    'com.foamdev.*',
    'foam.dao.DAO',
    'foam.lang.X',
    'foam.util.SafetyUtil'
  ],

  methods: [
    {
      name: 'runTest',
      javaCode: `
        var iTSI = new ITSI();
        test ( SafetyUtil.isEmpty(iTSI.getId()), "ID empty before create");
        iTSI = (ITSI) ((DAO) x.get("iTSIDAO")).put(iTSI);
        test ( ! SafetyUtil.isEmpty(iTSI.getId()), "ID set after create");
      `
    }
  ]
});
