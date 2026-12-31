const questionBank = [
  {
    q: "Which Azure service provides serverless computing?",
    o: [
      "Azure Virtual Machines",
      "Azure Container Instances",
      "Azure Functions",
      "Azure Storage"
    ],
    a: 2
  },
  {
    q: "Which Azure service is used to store certificates?",
    o: [
      "Azure Security Center",
      "Azure Storage Account",
      "Azure Key Vault",
      "Azure Information Protection"
    ],
    a: 2
  },
    {
    q: "Which cloud model includes on-premises and cloud resources?",
    o: [
      "Private cloud",
      "Public cloud",
      "Hybrid cloud",
      "Community cloud"
    ],
    a: 2
  },
  {
    q: "Which Azure service helps monitor Azure resources?",
    o: [
      "Azure Monitor",
      "Azure DNS",
      "Azure Files",
      "Azure Key Vault"
    ],
    a: 0
  },
  {
    q: "Which cloud service model provides virtual machines?",
    o: [
      "SaaS",
      "PaaS",
      "IaaS",
      "Serverless"
    ],
    a: 2
  },  {
    q: "When implementing a SaaS solution, what are you responsible for configuring?",
    o: [
      "High availability",
      "Scalability rules",
      "Installing the SaaS solution",
      "The SaaS solution"
    ],
    a: 3
  },
  {
    q: "Which feature ensures that Azure servers remain available if a data center fails?",
    o: [
      "Fault tolerance",
      "Elasticity",
      "Scalability",
      "Low latency"
    ],
    a: 0
  },
  {
    q: "An organization wants to decommission its data center. Which cloud model should it use?",
    o: [
      "Private cloud",
      "Hybrid cloud",
      "Public cloud",
      "Hyper-V host"
    ],
    a: 2
  },
  
  {
    q: "When planning to migrate a public website to Azure, you must plan to pay monthly usage costs. Is this statement correct?",
    o: [
      "No change is needed",
      "Deploy a VPN",
      "Pay to transfer all website data to Azure",
      "Reduce the number of connections to the website"
    ],
    a: 0
  },
  {
    q: "An Azure administrator plans to run a PowerShell script that creates Azure resources. The computer runs Linux and has Azure CLI tools installed. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "An Azure administrator plans to run a PowerShell script that creates Azure resources. The computer runs Chrome OS and uses Azure Cloud Shell. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "An Azure administrator plans to run a PowerShell script that creates Azure resources. The computer runs macOS and has PowerShell Core 6.0 installed. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "You have an Azure environment with 10 virtual networks and 100 virtual machines. You need to limit inbound traffic to all Azure virtual networks. What should you create?",
    o: [
      "One network security group (ASG)",
      "10 virtual network gateways",
      "10 Azure ExpressRoute circuits",
      "One Azure Firewall"
    ],
    a: 3
  },
  {
    q: "You plan to map a network drive from several Windows 10 computers to Azure Storage. What should you create?",
    o: [
      "An Azure SQL database",
      "A virtual machine data disk",
      "A Files service in a storage account",
      "A Blobs service in a storage account"
    ],
    a: 2
   },
  {
    q: "Which Azure service should you use to correlate events from multiple resources into a centralized repository?",
    o: ["Azure Event Hubs", "Azure Analysis Services", "Azure Monitor", "Azure Log Analytics"],
    a: 0
  },
  {
    q: "You need to ensure that VM1 is accessible from the Internet over HTTP. You modify a DDoS protection plan. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "You need to ensure that VM1 is accessible from the Internet over HTTP. You modify an Azure Firewall. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "You need to ensure that VM1 is accessible from the Internet over HTTP. You modify an Azure Traffic Manager profile. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "Which Azure service should you use when users connect from an anonymous IP address and must be prompted to change their password?",
    o: ["Azure AD Connect Health", "Azure AD Privileged Identity Management", "Azure Advanced Threat Protection", "Azure AD Identity Protection"],
    a: 3
  },
  {
    q: "Which Azure solution can limit the types of connections from web servers to database servers?",
    o: ["Network security groups (NSGs)", "Azure Service Bus", "A local network gateway", "A route filter"],
    a: 0
  },
  {
    q: "To what should an application connect to retrieve security tokens?",
    o: ["An Azure Storage account", "Azure Active Directory", "A certificate store", "Azure Key Vault"],
    a: 1
  },
  {
    q: "Which Azure service provides compliance management for Azure resources across multiple subscriptions?",
    o: ["Resource groups", "Management groups", "Azure policies", "Azure App Service plans"],
    a: 2
  },
  {
    q: "Your company plans to migrate its on-premises resources to Azure. How can you minimize the impact on users?",
    o: ["Implement Azure MFA", "Sync all Active Directory accounts to Azure AD", "Ask all users to change passwords", "Create guest accounts for each user"],
    a: 1
  },
  {
    q: "A Basic Azure support plan is recommended when technical support engineers must be available by phone or email. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "A Standard Azure support plan is recommended when technical support engineers must be available by phone or email. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "A Premier Azure support plan is recommended when technical support engineers must be available by phone or email. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "Which Azure support plan provides customer-specific architectural support such as design reviews?",
    o: ["Premier", "Developer", "Professional Direct", "Standard"],
    a: 0
  },
  {
    q: "According to the PDF, what is required to use Azure Cost Management?",
    o: ["A Dev/Test subscription", "Software Assurance", "An Enterprise Agreement (EA)", "A pay-as-you-go subscription"],
    a: 2
  },
  {
    q: "Your Azure trial account expired. What can you no longer do?",
    o: ["Create additional Azure AD user accounts", "Start an existing Azure virtual machine", "Access your data stored in Azure", "Access the Azure portal"],
    a: 1
  },
  {
    q: "You have several virtual machines in an Azure subscription. Can the virtual machines be moved to a new subscription?",
    o: ["No change is needed", "The virtual machines can be moved to the new subscription", "Only if they are in the same resource group", "Only if they run Windows Server 2016"],
    a: 1
  },
  {
    q: "Removing unused Azure Active Directory user accounts reduces Azure costs. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "Removing unused public IP addresses reduces Azure costs. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 0
  },
  {
    q: "Removing unused Azure Active Directory groups reduces Azure costs. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  }, 
 
  {
    q: "You need to create a new Azure virtual machine from an Android laptop. You use the PowerApps portal. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "You need to create a new Azure virtual machine from an Android laptop. You use Bash in Azure Cloud Shell. Does this meet the goal?",
    o: ["Yes", "No"],
    a: 1
  },
  {
    q: "Azure policies provide a common platform for deploying objects to a cloud infrastructure and implementing consistency across the Azure environment.",
    o: [
      "No change is needed",
      "Resource groups provide",
      "Azure Resource Manager provides",
      "Management groups provide"
    ],
    a: 2
  },
  {
    q: "A team needs to deploy and remove 50 customized virtual machines each week. Which Azure service minimizes administrative effort?",
    o: [
      "Azure virtual machine scale sets",
      "Microsoft Managed Desktop",
      "Azure DevTest Labs",
      "Azure Reserved Virtual Machine Instances"
    ],
    a: 2
  },
  {
    q: "When delegating permissions to several Azure virtual machines simultaneously, the VMs must be deployed to the same Azure region.",
    o: [
      "No change is needed",
      "By using the same Azure Resource Manager template",
      "To the same resource group",
      "To the same availability zone"
    ],
    a: 2
  },
  {
    q: "What is the primary benefit of using a public cloud service for servers?",
    o: [
      "The public cloud is owned by the public, not a private corporation",
      "All public cloud resources can be freely accessed by everyone",
      "The public cloud is a crowd-sourcing solution",
      "The public cloud is shared by multiple corporations"
    ],
    a: 3
  },
  {
    q: "What should you use to evaluate whether your company's Azure environment meets regulatory requirements?",
    o: [
      "Compliance Manager from the Security Trust Portal",
      "The Advisor blade from Azure Policy",
      "The Knowledge Center website",
      "The Security Center blade from the Azure portal"
    ],
    a: 3
  },
  {
    q: "Which process verifies a user's credentials?",
    o: [
      "No change is needed",
      "Authentication",
      "Federation",
      "Ticketing"
    ],
    a: 1
  },
  {
    q: "Which Azure solution encrypts administrative credentials during automated server deployment?",
    o: [
      "Azure Key Vault",
      "Azure Multi-Factor Authentication",
      "Azure Security Center",
      "Azure Information Protection"
    ],
    a: 0
  },
  {
    q: "An Azure Policy does not allow virtual networks in a resource group. What happens to an existing virtual network in that group?",
    o: [
      "No change is needed",
      "It is moved automatically to another resource group",
      "It continues to function normally",
      "It becomes a read-only object"
    ],
    a: 2
  },
  {
    q: "What can Azure Information Protection encrypt?",
    o: [
      "An Azure Storage account",
      "Documents and email messages",
      "An Azure SQL database",
      "Network traffic"
    ],
    a: 1
  },
  {
    q: "If a resource group has a delete lock, what must happen before an administrator can delete it?",
    o: [
      "No change is needed",
      "The delete lock must be removed",
      "An Azure Policy must be modified",
      "An Azure tag must be added"
    ],
    a: 1
  },
  {
    q: "Administrators must only be allowed to create Azure resources in specified regions. What should you create?",
    o: [
      "A read-only lock",
      "A reservation",
      "An Azure Policy",
      "A management group"
    ],
    a: 2
  },
  {
    q: "A server named FinServer must be on a separate network segment from other servers. Which Azure solution should you recommend?",
    o: [
      "A separate resource group for FinServer",
      "A virtual network for FinServer and another virtual network for the other servers",
      "A VPN for FinServer and a virtual network gateway for each other server",
      "One resource group and a resource lock for FinServer"
    ],
    a: 1
  },
  {
    q: "What is guaranteed in an Azure Service Level Agreement (SLA) for virtual machines?",
    o: [
      "Uptime",
      "Feature availability",
      "Bandwidth",
      "Performance"
    ],
    a: 0
  },  {
    q: "An Azure service is available to all Azure customers when it is in public preview. Is this statement correct?",
    o: [
      "No change is needed",
      "Private preview",
      "Development",
      "An Enterprise Agreement (EA) subscription"
    ],
    a: 0
  },
  {
    q: "You deploy an Azure resource. The resource becomes unavailable for an extended period due to a service outage. What will Microsoft do?",
    o: [
      "No change is needed",
      "Automatically migrate the resource to another subscription",
      "Automatically credit your account",
      "Send you a coupon code"
    ],
    a: 2
  },
  {
    q: "Your company has 10 offices and needs billing reports showing Azure resource utilization for each office. Which Azure Resource Manager feature should you use?",
    o: [
      "Tags",
      "Templates",
      "Locks",
      "Policies"
    ],
    a: 0
  },
  {
    q: "You need to increase the Azure subscription quota for managed Microsoft SQL Server instances. What should you do?",
    o: [
      "Create a service health alert",
      "Upgrade your support plan",
      "Modify an Azure policy",
      "Create a new support request"
    ],
    a: 3
  },
  {
    q: "After creating a virtual machine, you need to allow connections from TCP port 8080. Which resource should you modify?",
    o: [
      "Network security group (NSG)",
      "Virtual network gateway",
      "Virtual network",
      "Route table"
    ],
    a: 0
  },
  {
    q: "Azure Germany can be used by which users?",
    o: [
      "Only legal residents of Germany",
      "Only enterprises registered in Germany",
      "Only enterprises purchasing Azure licenses from a German partner",
      "Any user or enterprise that requires its data to reside in Germany"
    ],
    a: 3
  },
  {
    q: "If a resource group named RG1 has a delete lock, what must happen before an administrator can delete RG1?",
    o: [
      "No change is needed",
      "The delete lock must be removed",
      "An Azure policy must be modified",
      "An Azure tag must be added"
    ],
    a: 1
  },
  {
    q: "Your company plans to migrate all on-premises data to Azure. You need to identify whether Azure complies with the company's regional requirements. What should you use?",
    o: [
      "The Knowledge Center",
      "Azure Marketplace",
      "The Azure portal",
      "The Trust Center"
    ],
    a: 3
  }
 ];
